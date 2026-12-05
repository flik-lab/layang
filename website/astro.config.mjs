// Layang docs. Built to website/dist and published under /docs/ next to the landing page.
// Offline: fonts are bundled, no CDN, no analytics.
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://layang.mff.web.id",
  base: "/docs",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Layang",
      description:
        "Docs for Layang, the desktop app and CLI for gRPC, gRPC-Web, WebSocket and REST with workspace files in Git.",
      logo: { src: "./src/assets/layang-logo.png", alt: "" },
      favicon: "/favicon.png",
      customCss: ["./src/styles/layang.css"],
      components: { SocialIcons: "./src/components/HeaderLinks.astro" },
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/flik-lab/layang" }],
      lastUpdated: false,
      pagination: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        {
          label: "Getting started",
          items: [
            { label: "What Layang is", slug: "index" },
            { label: "Install", slug: "getting-started/install" },
            { label: "Standalone CLI", slug: "getting-started/cli" },
            { label: "Windows setup and updates", slug: "getting-started/windows" },
          ],
        },
        {
          label: "Guides",
          items: [
            { label: "Send requests", slug: "guides/send-requests" },
            { label: "Environments and variables", slug: "guides/environments" },
            { label: "Mock a gRPC method", slug: "guides/mock-quickstart" },
            { label: "gRPC mock scenarios", slug: "guides/grpc-scenarios" },
            { label: "REST mocks", slug: "guides/rest-mocks" },
            { label: "WebSocket mocks", slug: "guides/websocket-mocks" },
            { label: "Publish workspace docs", slug: "guides/publish-docs" },
            { label: "HTTPS certificates", slug: "guides/certificates" },
            { label: "Source control", slug: "guides/source-control" },
            { label: "Benchmarks", slug: "guides/benchmarks" },
            { label: "Run in CI", slug: "guides/ci" },
          ],
        },
        {
          label: "Reference",
          items: [
            { label: "CLI commands", slug: "reference/cli" },
            { label: "Workspace format v6", slug: "reference/workspace-format" },
            { label: "gRPC scenario files", slug: "reference/grpc-scenario-files" },
          ],
        },
        {
          label: "Architecture",
          items: [
            { label: "Overview", slug: "architecture" },
            { label: "Desktop app", slug: "architecture/desktop-app" },
            { label: "Mock servers", slug: "architecture/mock-servers" },
            { label: "CLI and shared library", slug: "architecture/cli-and-library" },
            { label: "Workspace files", slug: "architecture/workspace" },
            { label: "Flows", slug: "architecture/flows" },
            { label: "Security", slug: "architecture/security" },
            { label: "Deployment and logs", slug: "architecture/deployment" },
            { label: "Decisions", slug: "architecture/decisions" },
          ],
        },
        {
          label: "Contributing",
          collapsed: true,
          items: [
            { label: "Setup", slug: "contributing/setup" },
            { label: "Testing", slug: "contributing/testing" },
          ],
        },
        { label: "Changelog", slug: "changelog" },
      ],
    }),
  ],
});
