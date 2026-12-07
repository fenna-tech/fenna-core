/** @type {import("next").NextConfig} */
const nextConfig = {
  async headers() {
      return [
        {
          source: "/.well-known/apple-app-site-association",
          headers: [{ key: "Content-Type", value: "application/json" }],
        },
      ];
    },
  async redirects() {
    return [
      // Legacy top-level portal paths → consolidated /apps/* paths
      {
        source: "/install",
        destination: "/apps/install",
        permanent: true,
      },
      {
        source: "/navigate",
        destination: "/apps/navigate/docs",
        permanent: true,
      },
      {
        source: "/navigate/docs",
        destination: "/apps/navigate/docs",
        permanent: true,
      },
      {
        source: "/navigate/beta",
        destination: "/apps/navigate/beta",
        permanent: true,
      },
      {
        source: "/navigate/install",
        destination: "/apps/navigate/install",
        permanent: true,
      },
      {
        source: "/navigate/privacy",
        destination: "/apps/navigate/privacy",
        permanent: true,
      },
      {
        source: "/navigate/tos",
        destination: "/apps/navigate/terms",
        permanent: true,
      },
      {
        source: "/navigate/terms",
        destination: "/apps/navigate/terms",
        permanent: true,
      },
      {
        source: "/navigatemyday/privacy",
        destination: "/apps/navigate/privacy",
        permanent: true,
      },
      {
        source: "/navigatemyday/terms",
        destination: "/apps/navigate/terms",
        permanent: true,
      },
      {
        source: "/apps/navigate/tos",
        destination: "/apps/navigate/terms",
        permanent: true,
      },
      {
        source: "/apps/navigatemyday/privacy",
        destination: "/apps/navigate/privacy",
        permanent: true,
      },
      {
        source: "/apps/navigatemyday/terms",
        destination: "/apps/navigate/terms",
        permanent: true,
      },
      // kineō
      {
        source: "/apps/kineo/tos",
        destination: "/apps/kineo/terms",
        permanent: true,
      },
      // Secure Upload Portal → /apps/upload
      {
        source: "/dda",
        destination: "/apps/upload",
        permanent: true,
      },
      {
        source: "/dda/docs",
        destination: "/apps/upload",
        permanent: true,
      },
      {
        source: "/dda/docs/:path*",
        destination: "/apps/upload",
        permanent: true,
      },
      {
        source: "/secure-upload-portal",
        destination: "/apps/upload",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs",
        destination: "/apps/upload",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/:path*",
        destination: "/apps/upload",
        permanent: true,
      },
      {
        source: "/apps/secure-upload-portal",
        destination: "/apps/upload",
        permanent: true,
      },
      {
        source: "/apps/secure-upload-portal/:path*",
        destination: "/apps/upload/:path*",
        permanent: true,
      },
      // DDA clinic + technical docs → live admin docs on upload.develop.bc.ca
      {
        source: "/secure-upload-portal/dda",
        destination: "https://upload.develop.bc.ca/docs",
        permanent: false,
      },
      {
        source: "/secure-upload-portal/dda/:path*",
        destination: "https://upload.develop.bc.ca/docs/:path*",
        permanent: false,
      },
      {
        source: "/apps/upload/dda",
        destination: "https://upload.develop.bc.ca/docs",
        permanent: false,
      },
      {
        source: "/apps/upload/dda/:path*",
        destination: "https://upload.develop.bc.ca/docs/:path*",
        permanent: false,
      },
      // Former public DDA clinic pages → live admin docs
      {
        source: "/secure-upload-portal/docs/what-is-dda",
        destination: "https://upload.develop.bc.ca/docs",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/for-clinic-staff",
        destination: "https://upload.develop.bc.ca/docs/login-and-setup",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/creating-a-parent-link",
        destination: "https://upload.develop.bc.ca/docs/generate-a-link",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/for-parents",
        destination: "https://upload.develop.bc.ca/docs/for-parents",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/after-an-upload",
        destination: "https://upload.develop.bc.ca/docs/after-an-upload",
        permanent: true,
      },
      {
        source: "/apps/upload/docs/what-is-dda",
        destination: "https://upload.develop.bc.ca/docs",
        permanent: true,
      },
      {
        source: "/apps/upload/docs/for-clinic-staff",
        destination: "https://upload.develop.bc.ca/docs/login-and-setup",
        permanent: true,
      },
      {
        source: "/apps/upload/docs/creating-a-parent-link",
        destination: "https://upload.develop.bc.ca/docs/generate-a-link",
        permanent: true,
      },
      {
        source: "/apps/upload/docs/for-parents",
        destination: "https://upload.develop.bc.ca/docs/for-parents",
        permanent: true,
      },
      {
        source: "/apps/upload/docs/after-an-upload",
        destination: "https://upload.develop.bc.ca/docs/after-an-upload",
        permanent: true,
      },
      // The public Nextra docs were folded into /apps/upload; send any other old docs URL there.
      {
        source: "/apps/upload/docs/:path*",
        destination: "/apps/upload",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // If api.fenna.tech is still attached to this Vercel project, route its requests to /api/*
        {
          source: "/:path*",
          has: [{ type: "host", value: "api.fenna.tech" }],
          destination: "/api/:path*",
        },
        // If apps.fenna.tech is still attached, serve /apps at its root
        {
          source: "/",
          has: [{ type: "host", value: "apps.fenna.tech" }],
          destination: "/apps",
        },
      ],
    };
  },
};

export default nextConfig;
