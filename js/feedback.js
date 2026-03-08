document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("feedbackform");
    const previewButton = document.getElementById("formpreview");
    const previewContainer = document.querySelector(".pre-box-container");
    const attachmentInput = document.getElementById("attachment");
    const fileNamePreview = document.getElementById("fileNamePreview");

    attachmentInput.addEventListener("change", () => {
        fileNamePreview.textContent = attachmentInput.files.length 
            ? `Selected file: ${attachmentInput.files[0].name}` 
            : "No file selected";
    });

    previewButton.addEventListener("click", () => {
        const getValue = (selector) => document.querySelector(selector)?.value || "";
        const getCheckedValue = (name) => document.querySelector(`input[name="${name}"]:checked`)?.value || "";

        const previewData = {
            previewName: `Name: ${getValue("#nameinput")}`,
            previewEmail: `Email: ${getValue("#email")}`,
            previewVisit: `First Visit: ${getCheckedValue("visiting")}`,
            previewInformative: `Informative: ${getCheckedValue("informative")}`,
            previewSuggestion: `Suggestions: ${getValue("#Suggest")}`,
            previewSatisfaction: `Satisfaction: ${getCheckedValue("satisfaction")}`,
            previewRecommendation: `Recommendation: ${getCheckedValue("recommendation")}`,
            previewAdditional: `Additional Questions: ${getValue("#additionq")}`,
        };

        Object.entries(previewData).forEach(([id, text]) => {
            document.getElementById(id).textContent = text;
        });

        previewContainer.style.display = "block";
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("Thank you for your feedback!");
        form.reset();
        previewContainer.style.display = "none";
    });
});