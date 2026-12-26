import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://pratyush-purohit.vercel.app";

const headTag = (tag, attr, value) => {
  let el = document.head.querySelector(`${tag}[${attr}="${value}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  return el;
};

// Sets the title, description and canonical link for the current route.
// Pages with `noindex` (the not-found page) ask search engines to skip them instead.
const usePageMeta = ({ title, description, noindex = false }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    headTag("meta", "name", "description").setAttribute("content", description);
    if (noindex) {
      headTag("meta", "name", "robots").setAttribute("content", "noindex");
      headTag("link", "rel", "canonical").remove();
    } else {
      headTag("meta", "name", "robots").remove();
      const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
      headTag("link", "rel", "canonical").setAttribute("href", SITE + path);
    }
  }, [title, description, noindex, pathname]);
};

export default usePageMeta;
