import { useEffect } from "react";

const usePageSEO = ({ title, description, keywords }) => {
  useEffect(() => {
    document.title = title;

    const updateMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    };

    updateMeta("description", description);
    updateMeta("keywords", keywords);
  }, [title, description, keywords]);
};

export default usePageSEO;