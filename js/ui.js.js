/**
 * UI Controller, Canvas Radar Chart, & DOM Handler
 */
const UIController = {
    /**
     * HTML5 Canvas Radar Chart Renderer
     */
    renderRadarChart(canvasId, scores) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(centerX, centerY) - 40;

        ctx.clearRect(0, 0, width, height);

        const labels = ['Vocabulary', 'Grammar', 'Writing', 'Speaking'];
        const dataValues = [
            scores.vocabulary.score,
            scores.grammar.score,
            scores.writing.score,
            scores.speaking.score
        ];
        const numSides = labels.length;
        const angleStep = (Math.PI * 2) / numSides;

        // Draw background concentric webs
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1;
        for (let level = 1; level <= 4; level++) {
            const r = (radius / 4) * level;
            ctx.beginPath();
            for (let i = 0; i < numSides; i++) {
                const angle = i * angleStep - Math.PI / 2;
                const x = centerX + r * Math.cos(angle);
                const y = centerY + r * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Draw Axis lines and Labels
        ctx.fillStyle = '#475569';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        for (let i = 0; i < numSides; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(x, y);
            ctx.stroke();

            // Label Offset
            const labelX = centerX + (radius + 22) * Math.cos(angle);
            const labelY = centerY + (radius + 15) * Math.sin(angle);
            ctx.fillText(labels[i], labelX, labelY);
        }

        // Draw Data Polygon
        ctx.beginPath();
        for (let i = 0; i < numSides; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const valRatio = dataValues[i] / 100;
            const x = centerX + radius * valRatio * Math.cos(angle);
            const y = centerY + radius * valRatio * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();

        // Data Fill & Stroke
        ctx.fillStyle = 'rgba(2, 132, 199, 0.35)';
        ctx.fill();
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Data Points
        for (let i = 0; i < numSides; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const valRatio = dataValues[i] / 100;
            const x = centerX + radius * valRatio * Math.cos(angle);
            const y = centerY + radius * valRatio * Math.sin(angle);

            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#0284c7';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
        }
    },

    /**
     * Render Full Results Dashboard
     */
    displayResults(report, studentMeta) {
        // Hero
        document.getElementById('student-meta-display').textContent = `Student: ${studentMeta.name} | Duration: ${studentMeta.duration} | Date: ${new Date().toLocaleDateString()}`;
        document.getElementById('overall-cefr-badge').textContent = report.overallCEFR;
        document.getElementById('overall-score-num').textContent = `Overall Score: ${report.overallScore}/100`;

        // Skill Bars
        this.updateSkillBar('vocab', report.skills.vocabulary);
        this.updateSkillBar('grammar', report.skills.grammar);
        this.updateSkillBar('writing', report.skills.writing);
        this.updateSkillBar('speaking', report.skills.speaking);

        // Metrics
        document.getElementById('val-vocab-size').textContent = `~${report.estimatedVocabSize.toLocaleString()}`;
        document.getElementById('val-grammar-mastery').textContent = `${report.grammarMastery}%`;

        // Strengths & Weaknesses
        const strengthsContainer = document.getElementById('list-strengths');
        strengthsContainer.innerHTML = report.strengths.map(s => `<li>${s}</li>`).join('');

        const weaknessesContainer = document.getElementById('list-weaknesses');
        weaknessesContainer.innerHTML = report.weaknesses.map(w => `<li>${w}</li>`).join('');

        // Action Plan
        const planContainer = document.getElementById('container-study-plan');
        planContainer.innerHTML = report.studyPlan.map(p => `
            <div class="study-card">
                <h4>${p.title}</h4>
                <p style="font-size:0.85rem; margin-top:4px; color:var(--text-secondary);">${p.desc}</p>
            </div>
        `).join('');

        // Badges
        const badgesContainer = document.getElementById('badges-container');
        badgesContainer.innerHTML = report.badges.map(b => `
            <div class="badge-item">
                <span>${b.icon}</span>
                <span>${b.title}</span>
            </div>
        `).join('');

        // Render Canvas Radar
        this.renderRadarChart('radarChart', report.skills);
    },

    updateSkillBar(prefix, data) {
        document.getElementById(`${prefix}-skill-score`).textContent = `Score: ${data.score}/100 (${data.level})`;
        document.getElementById(`${prefix}-skill-bar`).style.width = `${data.score}%`;
    },

    /**
     * Modal View Generators
     */
    populateTeacherReport(report, studentMeta) {
        document.getElementById('tr-student-name').textContent = studentMeta.name;
        document.getElementById('tr-date').textContent = new Date().toLocaleDateString();
        document.getElementById('tr-time').textContent = studentMeta.duration;
        document.getElementById('tr-overall-cefr').textContent = report.overallCEFR;

        const tbody = document.getElementById('tr-table-body');
        tbody.innerHTML = `
            <tr><td>Vocabulary</td><td>${report.skills.vocabulary.score}/100</td><td>30%</td><td>${report.skills.vocabulary.level}</td></tr>
            <tr><td>Grammar</td><td>${report.skills.grammar.score}/100</td><td>35%</td><td>${report.skills.grammar.level}</td></tr>
            <tr><td>Writing</td><td>${report.skills.writing.score}/100</td><td>20%</td><td>${report.skills.writing.level}</td></tr>
            <tr><td>Speaking</td><td>${report.skills.speaking.score}/100</td><td>15%</td><td>${report.skills.speaking.level}</td></tr>
        `;

        document.getElementById('tr-study-recommendations').innerHTML = `
            <ul>${report.studyPlan.map(p => `<li><strong>${p.title}:</strong> ${p.desc}</li>`).join('')}</ul>
        `;
    },

    populateCertificate(report, studentMeta) {
        document.getElementById('cert-student-name').textContent = studentMeta.name;
        document.getElementById('cert-cefr-level').textContent = `CEFR Level ${report.overallCEFR}`;
        document.getElementById('cert-vocab-lvl').textContent = report.skills.vocabulary.level;
        document.getElementById('cert-grammar-lvl').textContent = report.skills.grammar.level;
        document.getElementById('cert-writing-lvl').textContent = report.skills.writing.level;
        document.getElementById('cert-speaking-lvl').textContent = report.skills.speaking.level;
        document.getElementById('cert-date').textContent = new Date().toLocaleDateString();
    }
};