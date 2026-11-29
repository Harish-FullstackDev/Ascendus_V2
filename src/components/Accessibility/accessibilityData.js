// Accessibility Statement content. Laid out by AccessibilityContent in the same
// sidebar-and-sections format as the legal pages.
//
// Review before publishing: the conformance target, measures and known
// limitations describe intent and should be confirmed by an accessibility audit.

export const sections = [
  "Summary",
  "Our Commitment",
  "Conformance Status",
  "Measures We Take",
  "Compatibility",
  "Known Limitations",
  "Alternative Formats",
  "Feedback and Contact",
  "Ongoing Review",
];

export const sectionContent = {
  Summary: {
    title: "Accessibility Statement",
    paragraphs: [
      "Ascendus is committed to making its website usable by as many people as possible, including people with disabilities. This statement explains the standard we work towards, the steps we take, the limitations we know about and how to contact us if you have difficulty using any part of the website.",
    ],
  },

  "Our Commitment": {
    title: "Our Commitment",
    paragraphs: [
      "We want every visitor to be able to find information about our services, read our insights and contact our team, whatever device, browser or assistive technology they use.",
      "Accessibility is considered when we design new pages, write content and choose third-party tools, and we continue to improve existing pages over time.",
    ],
  },

  "Conformance Status": {
    title: "Conformance Status",
    paragraphs: [
      {
        parts: [
          "The Web Content Accessibility Guidelines (WCAG) define requirements for designers and developers to improve accessibility for people with disabilities. We are working towards conformance with ",
          { text: "WCAG 2.1", href: "https://www.w3.org/TR/WCAG21/" },
          " at Level AA.",
        ],
      },
      "Some parts of the website may not yet fully meet this standard. Where we are aware of issues, they are listed under Known Limitations below.",
    ],
  },

  "Measures We Take": {
    title: "Measures We Take",
    paragraphs: ["To support accessibility, we aim to:"],
    bullets: [
      "Use a clear page structure with meaningful headings and landmarks.",
      "Provide text alternatives for images that carry information.",
      "Make navigation menus, buttons and forms usable with a keyboard.",
      "Label form fields clearly and explain errors in text, not by colour alone.",
      "Maintain sufficient colour contrast between text and its background.",
      "Build responsive layouts that work on mobile devices and when text is enlarged.",
      "Write content in plain, concise language.",
    ],
  },

  Compatibility: {
    title: "Compatibility",
    paragraphs: [
      "The website is designed to work with current versions of major browsers, including Google Chrome, Microsoft Edge, Mozilla Firefox and Apple Safari, and with common assistive technologies such as screen readers and screen magnifiers.",
      "Older browsers and assistive technologies may not display every feature as intended.",
    ],
  },

  "Known Limitations": {
    title: "Known Limitations",
    paragraphs: ["Despite our efforts, some content may not yet be fully accessible:"],
    bullets: [
      "Third-party tools, such as embedded booking calendars and maps, are provided by external services and may not fully meet WCAG 2.1 Level AA.",
      "Some older documents, such as PDF reports and whitepapers, may not be fully tagged for screen readers.",
      "Some pages use animation as content scrolls into view.",
    ],
  },

  "Alternative Formats": {
    title: "Alternative Formats",
    paragraphs: [
      "If you need information from this website in a different format, such as an accessible document or plain text, please contact us and we will do our best to provide it.",
    ],
  },

  "Feedback and Contact": {
    title: "Feedback and Contact",
    paragraphs: [
      "We welcome your feedback on the accessibility of this website. If you have difficulty accessing any content or using any feature, please let us know. Include the page address and a short description of the problem so we can look into it.",
      {
        parts: [
          "Email: ",
          { text: "info@ascendus.sa", href: "mailto:info@ascendus.sa" },
        ],
      },
      {
        parts: [
          "Phone: ",
          { text: "+966 573956334", href: "tel:+966573956334" },
        ],
      },
    ],
  },

  "Ongoing Review": {
    title: "Ongoing Review",
    paragraphs: [
      "We review this statement as the website changes and update it when we make improvements or identify new issues.",
    ],
  },
};
