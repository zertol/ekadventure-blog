import { Link } from "@/i18n/navigation";
import { SearchResultType } from "@/types/search-result-type";
import { escapeHtml, highlightTerm } from "@/utils/data/helpers";
import { useTranslations } from "next-intl";
import Image from "next/image";
import NextLink from "next/link";

type SearchResultProps = {
  result: SearchResultType;
  highlight: string;
  outsideLocale?: boolean;
};

const SearchResultContent: React.FC<SearchResultProps & { label: string }> = ({
  result,
  highlight,
  outsideLocale,
  label,
}) => {
  const titleHtml = highlight
    ? highlightTerm(result.title || result.name, highlight)
    : escapeHtml(result.title);

  const snippetHtml =
    result.snippet && highlight
      ? highlightTerm(result.snippet, highlight)
      : result.snippet;

  return (
    <div className="flex justify-start p-3 gap-4">
      <div className="shrink-0 flex items-center">
        {result.featuredMedia?.url && (
          <Image
            src={result.featuredMedia?.url}
            alt={result.featuredMedia?.alt || ""}
            width={100}
            height={100}
            className="w-15 h-full object-cover rounded"
          />
        )}
      </div>
      <div className="rounded">
        <div className="flex-left-col mb-2">
          <span className="text-xs p-0 px-3 bg-background-green-accent rounded-sm text-white">
            {label}
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          {outsideLocale ? (
            <NextLink
              href={result.href || "#"}
              className="font-semibold text-xs text-white underline hover:text-background-green-accent"
              dangerouslySetInnerHTML={{ __html: titleHtml }}
            />
          ) : (
            <Link
              href={result.href || "#"}
              className="font-semibold text-xs text-white underline hover:text-background-green-accent"
              dangerouslySetInnerHTML={{ __html: titleHtml }}
            />
          )}
        </div>

        {snippetHtml && (
          <p
            className="mt-1 text-white text-xs"
            dangerouslySetInnerHTML={{ __html: snippetHtml }}
          />
        )}
      </div>
    </div>
  );
};

const LocalizedSearchResult: React.FC<SearchResultProps> = (props) => {
  const tUI = useTranslations("UI");
  const label = props.result._type === "category"
    ? tUI("searchResultCategoryHeader")
    : tUI("searchResultPostHeader");

  return <SearchResultContent {...props} label={label} />;
};

const SearchResult: React.FC<SearchResultProps> = (props) => {
  if (props.outsideLocale) {
    const label = props.result._type === "category" ? "Category" : "Post";
    return <SearchResultContent {...props} label={label} />;
  }

  return <LocalizedSearchResult {...props} />;
};

export default SearchResult;
