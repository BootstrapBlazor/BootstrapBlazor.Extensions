// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.Net;
using System.Net.Sockets;
using System.Text.Json;

namespace BootstrapBlazor.Components;

sealed class MediaMtxWebRtcConfiguration
{
    public IPEndPoint IceEndpoint { get; private set; }
    public bool IpsFromInterfaces { get; private set; }
    public List<string> AdditionalHosts { get; private set; } = ["127.0.0.1"];

    private MediaMtxWebRtcConfiguration()
    {
        IceEndpoint = new IPEndPoint(IPAddress.Loopback, 0);
    }

    public static async Task<MediaMtxWebRtcConfiguration> LoadAsync(string? path, int port, CancellationToken cancellationToken)
    {
        var result = new MediaMtxWebRtcConfiguration();
        if (path is not null)
        {
            if (string.IsNullOrWhiteSpace(path))
            {
                throw new ArgumentException("WebRtcConfigPath must not be empty.");
            }
            var text = await File.ReadAllTextAsync(Path.GetFullPath(path, AppContext.BaseDirectory), cancellationToken);
            result.Parse(text);
        }
        if (result.IceEndpoint.Port == 0)
        {
            result.IceEndpoint = new IPEndPoint(IPAddress.Loopback, port);
        }
        return result;
    }

    private void Parse(string text)
    {
        var seen = new HashSet<string>(StringComparer.Ordinal);
        var hosts = new List<string>();
        var inHosts = false;
        var lineNumber = 0;
        using var reader = new StringReader(text);
        while (reader.ReadLine() is { } line)
        {
            lineNumber++;
            if (string.IsNullOrWhiteSpace(line) || line.TrimStart().StartsWith('#'))
            {
                continue;
            }
            if (line.StartsWith("  - ", StringComparison.Ordinal) && inHosts)
            {
                var host = ReadScalar(line[4..], lineNumber);
                if (Uri.CheckHostName(host) == UriHostNameType.Unknown || host.IndexOfAny(['%', '[', ']']) >= 0)
                {
                    throw Invalid(lineNumber);
                }
                hosts.Add(host);
                continue;
            }
            if (char.IsWhiteSpace(line[0]))
            {
                throw Invalid(lineNumber);
            }

            var separator = line.IndexOf(':');
            if (separator <= 0)
            {
                throw Invalid(lineNumber);
            }
            if (separator + 1 < line.Length && line[separator + 1] != ' ')
            {
                throw Invalid(lineNumber);
            }
            var key = line[..separator];
            var value = line[(separator + 1)..].Trim();
            if (!seen.Add(key))
            {
                throw Invalid(lineNumber);
            }
            inHosts = false;
            switch (key)
            {
                case "webrtcLocalUDPAddress":
                    SetIceEndpoint(ReadScalar(value, lineNumber), lineNumber);
                    break;
                case "webrtcIPsFromInterfaces":
                    IpsFromInterfaces = value switch
                    {
                        "true" => true,
                        "false" => false,
                        _ => throw Invalid(lineNumber)
                    };
                    break;
                case "webrtcAdditionalHosts" when value.Length == 0:
                    inHosts = true;
                    break;
                default:
                    throw Invalid(lineNumber);
            }
        }
        if (seen.Contains("webrtcAdditionalHosts"))
        {
            if (hosts.Count == 0)
            {
                throw Invalid(lineNumber);
            }
            AdditionalHosts = hosts;
        }
    }

    private void SetIceEndpoint(string value, int lineNumber)
    {
        if (value.StartsWith(':') || !IPEndPoint.TryParse(value, out var endpoint) || endpoint.Port == 0 ||
            endpoint.Address.AddressFamily is not (AddressFamily.InterNetwork or AddressFamily.InterNetworkV6) ||
            endpoint.Address.Equals(IPAddress.IPv6Any) ||
            (endpoint.Address.AddressFamily == AddressFamily.InterNetworkV6 && endpoint.Address.ScopeId != 0))
        {
            throw Invalid(lineNumber);
        }
        IceEndpoint = endpoint;
    }

    private static string ReadScalar(string value, int lineNumber)
    {
        value = value.Trim();
        if (value.StartsWith('"'))
        {
            try
            {
                return JsonSerializer.Deserialize<string>(value) is { Length: > 0 } parsed ? parsed : throw Invalid(lineNumber);
            }
            catch (JsonException)
            {
                throw Invalid(lineNumber);
            }
        }
        if (value.Length == 0 || value.Any(c => !(c is >= 'a' and <= 'z' or >= 'A' and <= 'Z' or >= '0' and <= '9' or '.' or '-' or ':' or '[' or ']')))
        {
            throw Invalid(lineNumber);
        }
        return value;
    }

    private static InvalidDataException Invalid(int lineNumber) =>
        new($"Invalid or unsupported WebRTC YAML fragment at line {lineNumber}.");
}
