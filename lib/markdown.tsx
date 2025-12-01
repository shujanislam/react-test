import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import "highlight.js/styles/base16/dracula.css";

import { newKey } from "../utils/newKey.ts";
import { handleCopy } from "../utils/copyFunction.ts";

// components
import Button from "../components/Button";
import Navbar from "../components/Navbar";
import Image from "../components/Image";
import Card from "../components/Card";
import CreateApiBlock from "../components/Api";
import CreateCodeBlock from "../components/Code";
import CreateBashBlock from "../components/Bash";
import CreateAssessmentBlock from "../components/Assesment";
import Sidebar from "../components/Sidebar";
import Video from "../components/Video";
import Footer from "../components/Footer";

export async function parseMarkdown(md: string) {
  const { content, data: frontmatter } = matter(md);

  let components: Record<string, React.ReactNode> = {};

  // Helper function to extract content within braces (single or multi-line)
  function extractBracedContent(
    lines: string[],
    startIndex: number,
    startLine: string
  ): { content: string; endIndex: number } {
    const afterDirective = startLine.substring(startLine.indexOf("{"));

    // Check if it's a single-line brace: {...}
    const openCount = (afterDirective.match(/\{/g) || []).length;
    const closeCount = (afterDirective.match(/\}/g) || []).length;

    if (openCount === closeCount && afterDirective.includes("}")) {
      const openIndex = afterDirective.indexOf("{");
      const closeIndex = afterDirective.lastIndexOf("}");
      return {
        content: afterDirective.substring(openIndex + 1, closeIndex).trim(),
        endIndex: startIndex,
      };
    }

    // Multi-line: collect until closing brace
    let content = afterDirective.substring(1).trim(); // Remove opening brace and trim
    let braceCount = 1;
    let currentIndex = startIndex + 1;

    while (currentIndex < lines.length && braceCount > 0) {
      const line = lines[currentIndex];

      for (const char of line) {
        if (char === "{") braceCount++;
        if (char === "}") braceCount--;
      }

      if (braceCount > 0) {
        content += "\n" + line;
      } else {
        // Found closing brace
        const closingIndex = line.lastIndexOf("}");
        content += "\n" + line.substring(0, closingIndex);
        return { content: content.trim(), endIndex: currentIndex };
      }

      currentIndex++;
    }

    return { content: content.trim(), endIndex: currentIndex - 1 };
  }

  function preprocess(text: string) {
    const lines = text.split("\n");
    let out: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // ---------- TITLE ----------
      if (line.startsWith("@title")) {
        frontmatter.title = line.replace("@title", "").trim();
        continue;
      }

      // ---------- BUTTON ----------
      if (line.startsWith("@button")) {
        const label = line.replace("@button", "").trim();
        const key = newKey();

        components[key] = Button(label);

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- NAVBAR (Tailwind v3 version) ----------
      if (line.startsWith("@navbar")) {
        const raw = line.replace("@navbar", "").trim();
        const items = raw.split("|").map((x) => x.trim());
        const links = items.map((item) => {
          const match = item.match(/\[(.*?)\]/);
          return match ? match[1] : "#";
        });
        const labels = items.map((item) => item.split("[")[0].trim());
        const key = newKey();
        // React JSX version stored in components
        components[key] = Navbar(labels, links);
        out.push(`<div data-comp="${key}"></div>`);
        out.push(`<div style="height: 80px"></div>`); // navbar offset
        continue;
      }

      // ---------- IMG ----------
      if (line.startsWith("@img")) {
        const src = line.replace("@img", "").trim();
        const key = newKey();

        components[key] = Image(src);

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }
      // ---------- SIDEBAR ----------
      if (line.startsWith("@sidebar")) {
        const raw = line.replace("@sidebar", "").trim();

        const sections = raw.split("|").map((s) => s.trim());
        const key = newKey();

        components[key] = Sidebar(sections);

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- ROUTE ----------
      if (line.startsWith("@api")) {
        const raw = line.replace("@api", "").trim();
        const [methodEndpoint, dataRaw] = raw.split("|").map((s) => s.trim());
        const [method, api_url] = methodEndpoint
          .split(" ")
          .map((s) => s.trim());
        const [endpoint, urlRaw] = api_url.split(",").map((s) => s.trim());

        const url = urlRaw ? urlRaw.replace(/[\[\]]/g, "").trim() : null;

        const parsePairs = (raw: any) =>
          !raw
            ? []
            : raw.split(",").map((pair: any) => {
                const [k, v] = pair.split(":").map((s: any) => s.trim());
                return { key: k, value: v };
              });

        const fields = parsePairs(dataRaw);

        const methodColors: Record<string, string> = {
          GET: "text-blue-400",
          POST: "text-green-400",
          PUT: "text-yellow-400",
          DELETE: "text-red-400",
        };

        const colorClass =
          methodColors[method] || "text-gray-300 border border-gray-700/40";

        const key = newKey();

        components[key] = CreateApiBlock(
          method,
          endpoint,
          dataRaw,
          fields,
          url,
          colorClass
        );

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- ASSESSMENT ----------
      if (line.startsWith("@assessment") || line.startsWith("@assesment")) {
        const raw = line.replace(/@asses?ment/, "").trim();

        const headerMatch = raw.match(/\[(.*?)\]/);
        const descMatch = raw.match(/\{(.*?)\}/);
        const idMatch = raw.match(/\<(.*?)\>/);
        const funcMatch = raw.match(/\((.*)\)\s*$/);

        const header = headerMatch ? headerMatch[1].trim() : "Assessment";
        const description = descMatch ? descMatch[1].trim() : "";

        const inputId = idMatch
          ? idMatch[1].trim()
          : `textfield-${Math.random().toString(36).slice(2)}`;

        const func = funcMatch ? funcMatch[1].trim() : "";

        const key = newKey();

        components[key] = CreateAssessmentBlock(
          header,
          description,
          inputId,
          func
        );

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- CARD ----------
      if (line.startsWith("@card")) {
        const raw = line.replace("@card", "").trim();
        const [header, details] = raw.split("|").map((s) => s.trim());

        const key = newKey();

        components[key] = Card(header, details);

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- VIDEO ----------
      if (line.startsWith("@video")) {
        const raw = line.replace("@video", "").trim();
        const [url] = raw.split("|").map((s) => s.trim());

        const key = newKey();

        components[key] = Video(url);

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- CODE ----------
      if (line.startsWith("@code")) {
        const raw = line.replace("@code", "").trim();
        let codeLines: string[] = [];

        if (raw.includes("{")) {
          const result = extractBracedContent(lines, i, line);
          codeLines = result.content.split("\n").filter((l) => l);
          i = result.endIndex;
        } else {
          const matches = [...raw.matchAll(/\{([^}]+)\}/g)];
          codeLines = matches.length
            ? matches.map((m) => m[1].trim())
            : ["Code Error"];
        }

        const codeString = codeLines.join("\n");

        const key = newKey();

        components[key] = (
          <CreateCodeBlock codeString={codeString} onCopy={handleCopy} />
        );

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- BASH ----------
      if (line.startsWith("@bash")) {
        const raw = line.replace("@bash", "").trim();
        let bashLines: string[] = [];

        // Extract content
        if (raw.includes("{")) {
          const result = extractBracedContent(lines, i, line);
          bashLines = result.content.split("\n").filter((l) => l);
          i = result.endIndex;
        } else {
          const matches = [...raw.matchAll(/\{([^}]+)\}/g)];
          bashLines = matches.length
            ? matches.map((m) => m[1].trim())
            : ["Code Error"];
        }

        const bashString = bashLines.join("\n");

        const key = newKey();

        components[key] = (
          <CreateBashBlock bashString={bashString} onCopy={handleCopy} />
        );

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- FOOTER ----------
      if (line.startsWith("@footer")) {
        const raw = line.replace("@footer", "").trim();
        const items = raw.split(",").map((i) => i.trim());

        const key = newKey();

        components[key] = Footer(items);

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      // ---------- ALERT TYPES ----------
      if (
        line.startsWith("@info") ||
        line.startsWith("@alert") ||
        line.startsWith("@warning") ||
        line.startsWith("@success")
      ) {
        const typeMatch = line.match(
          /^@(info|alert|warning|success)\s*\{([^}]+)\}/
        );
        if (!typeMatch) continue;

        const [, type, message] = typeMatch;
        const key = newKey();

        const colors: Record<
          string,
          { bg: string; border: string; text: string }
        > = {
          info: {
            bg: "bg-blue-100",
            border: "border-blue-400",
            text: "text-blue-600",
          },
          alert: {
            bg: "bg-red-100",
            border: "border-red-400",
            text: "text-red-600",
          },
          warning: {
            bg: "bg-amber-100",
            border: "border-amber-400",
            text: "text-amber-600",
          },
          success: {
            bg: "bg-green-100",
            border: "border-green-400",
            text: "text-green-600",
          },
        };

        const color = colors[type];

        components[key] = (
          <div className="flex justify-center py-4">
            <div
              className={`w-full max-w-3xl ${color.border} ${color.bg} p-4 rounded-md`}
            >
              <p className={`font-medium ${color.text}`}>{message}</p>
            </div>
          </div>
        );

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }
      // ---------- SECTION ----------
      if (line.startsWith("@section")) {
        const raw = line.replace("@section", "").trim();
        let rawMarkdown = "";

        // Check if content is inline (single line with braces)
        if (raw.startsWith("{") && raw.endsWith("}")) {
          // Inline: @section { content }
          rawMarkdown = raw.slice(1, -1).trim();
        } else if (raw.startsWith("{")) {
          // Multi-line: @section { ... }
          const result = extractBracedContent(lines, i, line);
          rawMarkdown = result.content;
          i = result.endIndex;
        }

        // Parse the markdown inside the section
        const parsedContent = unified()
          .use(remarkParse)
          .use(remarkRehype, { allowDangerousHtml: true })
          .use(rehypeStringify, { allowDangerousHtml: true })
          .processSync(rawMarkdown);

        let parsedHtml = String(parsedContent);

        // Tailwind heading classes
        const headingClasses: Record<number, string> = {
          1: "text-4xl font-bold text-white sm:truncate sm:text-3xl sm:tracking-tight",
          2: "text-3xl font-semibold text-white sm:text-2xl sm:tracking-tight",
          3: "text-2xl font-semibold text-white",
          4: "text-xl font-semibold text-white",
          5: "text-lg font-medium text-white",
          6: "text-base font-medium text-white",
        };

        // Safe heading injection
        parsedHtml = parsedHtml.replace(
          /<h([1-6])([^>]*)>/g,
          (match, levelStr, attrs) => {
            const level = Number(levelStr);
            const cls = headingClasses[level];

            if (attrs.includes("class=")) {
              return match.replace(
                /class="([^"]*)"/,
                (_full, existingClasses) =>
                  `<h${level} class="${existingClasses} ${cls}"`
              );
            }

            if (attrs.trim()) {
              return `<h${level} class="${cls}"${attrs}>`;
            }

            return `<h${level} class="${cls}">`;
          }
        );

        const key = newKey();

        components[key] = (
          <div className="flex-1 md:ml-4 px-6 md:px-12 py-5">
            <div
              className="max-w-3xl mx-auto leading-12 text-gray-200 prose prose-invert prose-neutral prose-p:text-gray-300 prose-a:text-green-500 prose-code:text-green-400 prose-pre:bg-neutral-900 prose-pre:border prose-pre:border-neutral-800"
              dangerouslySetInnerHTML={{ __html: parsedHtml }}
            />
          </div>
        );

        out.push(`<div data-comp="${key}"></div>`);
        continue;
      }

      out.push(line);
    }

    return out.join("\n");
  }

  const preprocessed = preprocess(content);

  const html = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(preprocessed);

  return {
    html: String(html),
    frontmatter,
    components,
  };
}
