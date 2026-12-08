// Licensed to the .NET Foundation under one or more agreements.
// The .NET Foundation licenses this file to you under the Apache 2.0 License
// See the LICENSE file in the project root for more information.
// Maintainer: Argo Zhang(argo@live.ca) Website: https://www.blazor.zone

using System.Net;
using System.Net.Sockets;

namespace BootstrapBlazor.Components;

sealed class MediaMtxWebRtcConfiguration
{
    public IPEndPoint IceEndpoint { get; }
    public bool IpsFromInterfaces { get; }
    public List<string> AdditionalHosts { get; }

    private MediaMtxWebRtcConfiguration(IPEndPoint iceEndpoint, bool ipsFromInterfaces, List<string> additionalHosts)
    {
        IceEndpoint = iceEndpoint;
        IpsFromInterfaces = ipsFromInterfaces;
        AdditionalHosts = additionalHosts;
    }

    public static MediaMtxWebRtcConfiguration Create(MediaMtxOptions options)
    {
        var ice = options.WebRtc.Ice;
        if (!IPAddress.TryParse(ice.Address, out var address) ||
            address.AddressFamily is not (AddressFamily.InterNetwork or AddressFamily.InterNetworkV6) ||
            address.Equals(IPAddress.IPv6Any) ||
            (address.AddressFamily == AddressFamily.InterNetworkV6 && address.ScopeId != 0))
        {
            throw new ArgumentException("WebRtc:Ice:Address must be a supported numeric IP address.");
        }
        if (ice.Port is < 1 or > 65535)
        {
            throw new ArgumentException("WebRtc:Ice:Port must be between 1 and 65535.");
        }
        var hosts = ice.AdditionalHosts ?? ["127.0.0.1"];
        if (hosts.Count == 0 || hosts.Any(host =>
            string.IsNullOrEmpty(host) || Uri.CheckHostName(host) == UriHostNameType.Unknown ||
            host.IndexOfAny(['%', '[', ']']) >= 0))
        {
            throw new ArgumentException("WebRtc:Ice:AdditionalHosts must contain valid IP addresses or host names.");
        }

        return new MediaMtxWebRtcConfiguration(new IPEndPoint(address, ice.Port),
            ice.IpsFromInterfaces, [.. hosts]);
    }
}
