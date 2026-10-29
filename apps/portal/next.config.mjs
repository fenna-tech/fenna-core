import nextra from "nextra";

const withNextra = nextra({
  contentDirBasePath: "/secure-upload-portal/docs",
  search: {
    codeblocks: false,
  },
  defaultShowCopyCode: true,
});

export default withNextra({
  async redirects() {
    return [
      {
        source: "/navigate/privacy",
        destination: "/navigatemyday/privacy",
        permanent: true,
      },
      {
        source: "/navigate/tos",
        destination: "/navigatemyday/terms",
        permanent: true,
      },
      {
        source: "/dda",
        destination: "/secure-upload-portal",
        permanent: true,
      },
      {
        source: "/dda/docs",
        destination: "/secure-upload-portal/docs",
        permanent: true,
      },
      {
        source: "/dda/docs/:path*",
        destination: "/secure-upload-portal/docs/:path*",
        permanent: true,
      },
      // Former public DDA clinic pages → unlisted internal docs
      {
        source: "/secure-upload-portal/docs/what-is-dda",
        destination: "/secure-upload-portal/dda",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/for-clinic-staff",
        destination: "/secure-upload-portal/dda/login-and-setup",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/creating-a-parent-link",
        destination: "/secure-upload-portal/dda/generate-a-link",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/for-parents",
        destination: "/secure-upload-portal/dda/for-parents",
        permanent: true,
      },
      {
        source: "/secure-upload-portal/docs/after-an-upload",
        destination: "/secure-upload-portal/dda/after-an-upload",
        permanent: true,
      },
    ];
  },
});
