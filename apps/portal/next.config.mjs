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
    ];
  },
});
