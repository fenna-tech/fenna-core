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
        source: "/dda",
        destination: "/secure-upload-portal",
        permanent: true,
      },
      {
        source: "/dda/:path*",
        destination: "/secure-upload-portal/:path*",
        permanent: true,
      },
    ];
  },
});
