import React from "react";

function InnerHtml({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: html }}></div>;
}

export default InnerHtml;
