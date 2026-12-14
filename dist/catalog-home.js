window.renderCatalogHomeLanguage=(language)=>{document.querySelectorAll('[data-catalog-en]').forEach(el=>{el.textContent=language==='zh'?el.dataset.catalogZh:el.dataset.catalogEn})};
