import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[
      new URL('https://imgs.search.brave.com/7nxMVEVPYgXGynfDU2SlwElKcSz5EgXPdEgbLaW70Qk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDI1MTQ0/ODEuanBn'),
      new URL("https://imgs.search.brave.com/AMdsw0hPmnPNe3YLKCbzHLV-WMSIKdkfYE-DXGJgK3U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnl0/aW1nLmNvbS92aV93/ZWJwL0Vhd3RJdV9S/bnRFL21heHJlc2Rl/ZmF1bHQud2VicA"),
      new URL("https://imgs.search.brave.com/3_oVg9tA1zXNPMaMuDYZ1jzlumAUtMoVqiRVwj-a1-c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bWVkaWEuYW1wbGll/bmNlLm5ldC9pL2Zy/YXNlcnNkZXYvZ2Ft/ZS1kZXNrdG9wLTJ4/MS1sZWdvP2ZtdD1h/dXRvJnVwc2NhbGU9/ZmFsc2Umdz05OTEm/aD00OTYmc209YyYk/aC10dGwk"),
      new URL("https://imgs.search.brave.com/xlJVzd8KNAhQG67ZYYt0K1hMpbP_pC8XfjVbjHe-dsA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtcHJkLmlnbmlt/Z3MuY29tLzIwMjUv/MDUvMDcvcm9ja3N0/YXItdGllci1iYW5u/ZXItMTc0NjYxNTg5/NDI0OC5qcGc_d2lk/dGg9Mzg0MA"),
      {
        protocol: 'https',
        hostname: 'shared.akamai.steamstatic.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'shared.fastly.steamstatic.com',
        pathname: '/**',
      },
    ]
  }
};

export default nextConfig;
