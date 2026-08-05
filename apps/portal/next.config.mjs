import nextra from "nextra";

const withNextra = nextra({
  contentDirBasePath: "/dda/docs",
  search: {
    codeblocks: false,
  },
  defaultShowCopyCode: true,
});

export default withNextra({});
