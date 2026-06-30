const btn = document.getElementById("generate");

btn.onclick = async () => {

    const idea = document.getElementById("idea").value.trim();

    if (!idea) {
        alert("Enter your business idea.");
        return;
    }

    const output = document.getElementById("output");

    output.innerHTML = `
        <div class="loading">
            ⏳ AI is creating your startup...
        </div>
    `;

    try {

        const response = await fetch("/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ idea })
        });

        const data = await response.json();

        const aiText = data.text || data.error || "No response.";

        output.innerHTML = `
            <div class="resultCard">

                <h2>🚀 LaunchMate AI</h2>

                <pre>${aiText}</pre>

                <button id="copyBtn">📋 Copy Result</button>

                <button id="downloadBtn">📄 Download PDF</button>

            </div>
        `;

        document.getElementById("copyBtn").onclick = () => {

            navigator.clipboard.writeText(aiText);

            alert("Copied!");

        };

        document.getElementById("downloadBtn").onclick = () => {

            const { jsPDF } = window.jspdf;

            const doc = new jsPDF();

            doc.setFontSize(18);

            doc.text("LaunchMate AI", 20, 20);

            doc.setFontSize(12);

            const lines = doc.splitTextToSize(aiText, 170);

            doc.text(lines, 20, 35);

            doc.save("LaunchMate_Result.pdf");

        };

    } catch (err) {

        output.innerHTML = `
            <div class="resultCard">

                <h2>❌ Error</h2>

                <p>${err.message}</p>

            </div>
        `;

    }

};