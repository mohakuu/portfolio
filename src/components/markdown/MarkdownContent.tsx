import Mermaid from "./Mermaid";

type Props = {
  html: string;
  className?: string;
};

/** renderMarkdown() で作った HTML を表示する */
export default function MarkdownContent({ html, className = "" }: Props) {
  return (
    <>
      <div
        className={`markdown ${className}`}
        // NOTE: content/ 以下の自分で書いた Markdown だけを表示するため、HTML をそのまま埋め込む
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {html.includes('class="mermaid"') && <Mermaid />}
    </>
  );
}
