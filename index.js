const md = require("markdown-it")({
    html: true,
    breaks: true,
    linkify: true,
  });
  
  // details
  const currentRole = "VP, Product & Solutions Engineering EMEA & APAC";
  const currentCompany = "Intuitive.ai";
  const currentCompanyUrl = "https://intuitive.ai";
  const currentCountry = "Bahrain";

  const fs = require("fs");
   
  (async () => {
    blurb = `Hello World !\n\nI am Nicolas (Nico) David, a French Entrepreneur and ${currentRole} at [${currentCompany}](${currentCompanyUrl}), based in ${currentCountry} &#127463;&#127469;. I am building a few things in stealth mode.\n\n![](https://github.com/anamorph/anamorph/workflows/README.md%20builder/badge.svg)`;
  
    const result = md.render(blurb);
  
    fs.writeFile("README.md", result, function (err) {
      if (err) return console.log(err);
      console.log(`${result} > README.md`);
    });
  })();
  
