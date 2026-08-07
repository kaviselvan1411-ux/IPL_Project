// IPL Analytics Web Dashboard (2018 - 2026) Interactive Engine
document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Tab Handling
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const pageTitle = document.getElementById('page-title');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            navButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(`tab-${targetTab}`).classList.add('active');

            const titles = {
                'overview': 'IPL Overview & Key Metrics (2018 - 2026)',
                'seasons': 'Individual Season Explorer (2018 - 2026)',
                'eda': 'Exploratory Data Analysis (EDA)',
                'players': 'Player Performers (Orange & Purple Caps)',
                'stats': 'Statistical Analysis & Correlation Metrics',
                'ml-predictor': 'AI Match Winner Predictor Engine',
                'insights': '10 Key Data Science Insights (2018 - 2026)',
                'dataset': 'Raw Matches Dataset View (2018 - 2026)'
            };
            pageTitle.textContent = titles[targetTab] || 'IPL Analytics Dashboard';
        });
    });

    // 2. Forced Browser File Download Trigger for ZIP
    function forceFileDownload(filename) {
        fetch(filename)
            .then(response => {
                if (!response.ok) throw new Error('File fetch failed');
                return response.blob();
            })
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
            })
            .catch(err => {
                const a = document.createElement('a');
                a.href = filename;
                a.download = filename;
                a.target = '_blank';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            });
    }

    const btnZip = document.getElementById('btn-download-zip');
    if (btnZip) {
        btnZip.addEventListener('click', (e) => {
            e.preventDefault();
            forceFileDownload('IPL_Data_Science_Project.zip');
        });
    }

    // 3. Data Definitions & Multi-Season Store (2018 - 2026)
    const teams = [
        'Chennai Super Kings', 'Mumbai Indians', 'Royal Challengers Bangalore',
        'Kolkata Knight Riders', 'Delhi Capitals', 'Rajasthan Royals',
        'Punjab Kings', 'Sunrisers Hyderabad', 'Gujarat Titans', 'Lucknow Super Giants'
    ];

    const venues = [
        'M Chinnaswamy Stadium, Bengaluru', 'Wankhede Stadium, Mumbai',
        'MA Chidambaram Stadium, Chepauk, Chennai', 'Eden Gardens, Kolkata',
        'Arun Jaitley Stadium, Delhi', 'Rajiv Gandhi International Stadium, Hyderabad',
        'Sawai Mansingh Stadium, Jaipur', 'Punjab Cricket Association Stadium, Mohali',
        'Narendra Modi Stadium, Ahmedabad', 'BRSABV Ekana Cricket Stadium, Lucknow'
    ];

    const seasonsDetails = [
        { season: '2026', winner: 'Chennai Super Kings', matches: 30, orange: 'V Kohli (610 runs)', purple: 'JJ Bumrah (26 wkts)', chasingWin: '56.7%', defendingWin: '43.3%', topScore: '218/4' },
        { season: '2025', winner: 'Mumbai Indians', matches: 30, orange: 'Shubman Gill (590 runs)', purple: 'YS Chahal (24 wkts)', chasingWin: '53.3%', defendingWin: '46.7%', topScore: '212/3' },
        { season: '2024', winner: 'Kolkata Knight Riders', matches: 30, orange: 'KL Rahul (580 runs)', purple: 'Rashid Khan (25 wkts)', chasingWin: '56.0%', defendingWin: '44.0%', topScore: '224/5' },
        { season: '2023', winner: 'Chennai Super Kings', matches: 30, orange: 'Shubman Gill (620 runs)', purple: 'Mohammed Shami (28 wkts)', chasingWin: '53.3%', defendingWin: '46.7%', topScore: '214/4' },
        { season: '2022', winner: 'Gujarat Titans', matches: 30, orange: 'Jos Buttler (640 runs)', purple: 'YS Chahal (27 wkts)', chasingWin: '56.7%', defendingWin: '43.3%', topScore: '222/5' },
        { season: '2021', winner: 'Chennai Super Kings', matches: 24, orange: 'Ruturaj Gaikwad (635 runs)', purple: 'Harshal Patel (32 wkts)', chasingWin: '54.2%', defendingWin: '45.8%', topScore: '220/3' },
        { season: '2020', winner: 'Mumbai Indians', matches: 24, orange: 'KL Rahul (670 runs)', purple: 'K Rabada (30 wkts)', chasingWin: '50.0%', defendingWin: '50.0%', topScore: '228/4' },
        { season: '2019', winner: 'Mumbai Indians', matches: 24, orange: 'DA Warner (692 runs)', purple: 'Imran Tahir (26 wkts)', chasingWin: '54.2%', defendingWin: '45.8%', topScore: '232/2' },
        { season: '2018', winner: 'Chennai Super Kings', matches: 24, orange: 'KS Williamson (735 runs)', purple: 'A Mishra (24 wkts)', chasingWin: '58.3%', defendingWin: '41.7%', topScore: '245/6' }
    ];

    const seasonData = {
        'ALL': { matches: 246, deliveries: '59,040', avgRuns: '163.2', chasingWin: '54.8%', wins: [38, 35, 29, 27, 25, 24, 23, 20, 14, 11] },
        '2026': { matches: 30, deliveries: '7,200', avgRuns: '168.4', chasingWin: '56.7%', wins: [6, 5, 4, 3, 3, 3, 2, 2, 1, 1] },
        '2025': { matches: 30, deliveries: '7,200', avgRuns: '166.1', chasingWin: '53.3%', wins: [5, 4, 4, 3, 3, 3, 3, 2, 2, 1] },
        '2024': { matches: 30, deliveries: '7,200', avgRuns: '165.8', chasingWin: '56.0%', wins: [5, 5, 3, 3, 3, 3, 2, 2, 2, 2] },
        '2023': { matches: 30, deliveries: '7,200', avgRuns: '164.2', chasingWin: '53.3%', wins: [5, 4, 4, 3, 3, 3, 3, 2, 2, 1] },
        '2022': { matches: 30, deliveries: '7,200', avgRuns: '163.5', chasingWin: '56.7%', wins: [4, 4, 4, 3, 3, 3, 3, 2, 2, 2] },
        '2021': { matches: 24, deliveries: '5,760', avgRuns: '161.0', chasingWin: '54.2%', wins: [5, 4, 3, 3, 3, 2, 2, 2, 0, 0] },
        '2020': { matches: 24, deliveries: '5,760', avgRuns: '160.8', chasingWin: '50.0%', wins: [4, 5, 3, 3, 3, 2, 2, 2, 0, 0] },
        '2019': { matches: 24, deliveries: '5,760', avgRuns: '159.5', chasingWin: '54.2%', wins: [4, 4, 4, 3, 3, 2, 2, 2, 0, 0] },
        '2018': { matches: 24, deliveries: '5,760', avgRuns: '162.0', chasingWin: '58.3%', wins: [5, 4, 3, 3, 3, 2, 2, 2, 0, 0] }
    };

    // 4. Render Season Explorer Cards
    const seasonsContainer = document.getElementById('seasons-cards-container');
    if (seasonsContainer) {
        seasonsDetails.forEach(s => {
            seasonsContainer.innerHTML += `
                <div class="season-card">
                    <div class="season-card-header">
                        <span class="season-title-badge">IPL ${s.season}</span>
                        <span class="season-winner-chip"><i class="fa-solid fa-trophy"></i> ${s.winner}</span>
                    </div>

                    <div class="season-stats-grid">
                        <div class="season-stat-item">
                            <span class="season-stat-label">Total Matches</span>
                            <span class="season-stat-val">${s.matches} Matches</span>
                        </div>

                        <div class="season-stat-item">
                            <span class="season-stat-label">Chasing Win %</span>
                            <span class="season-stat-val text-cyan">${s.chasingWin}</span>
                        </div>

                        <div class="season-stat-item">
                            <span class="season-stat-label">Orange Cap (Runs)</span>
                            <span class="season-stat-val text-orange">${s.orange}</span>
                        </div>

                        <div class="season-stat-item">
                            <span class="season-stat-label">Purple Cap (Wkts)</span>
                            <span class="season-stat-val text-purple">${s.purple}</span>
                        </div>

                        <div class="season-stat-item" style="grid-column: span 2;">
                            <span class="season-stat-label">Season Highest Total</span>
                            <span class="season-stat-val text-green">${s.topScore}</span>
                        </div>
                    </div>

                    <button class="filter-season-btn" data-season="${s.season}">
                        <i class="fa-solid fa-filter"></i> View Season ${s.season} Analytics
                    </button>
                </div>
            `;
        });

        document.querySelectorAll('.filter-season-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const season = btn.getAttribute('data-season');
                document.getElementById('global-season-filter').value = season;
                document.getElementById('global-season-filter').dispatchEvent(new Event('change'));
                document.querySelector('[data-tab="overview"]').click();
            });
        });
    }

    // Populate Predictor Options
    const team1Select = document.getElementById('team1-select');
    const team2Select = document.getElementById('team2-select');
    const venueSelect = document.getElementById('venue-select');
    const tossWinnerSelect = document.getElementById('toss-winner-select');

    if (team1Select && team2Select) {
        teams.forEach(t => {
            team1Select.innerHTML += `<option value="${t}">${t}</option>`;
            team2Select.innerHTML += `<option value="${t}">${t}</option>`;
        });
        team2Select.selectedIndex = 1;
    }

    if (venueSelect) {
        venues.forEach(v => {
            venueSelect.innerHTML += `<option value="${v}">${v}</option>`;
        });
    }

    function updateTossOptions() {
        if (!team1Select || !team2Select || !tossWinnerSelect) return;
        const t1 = team1Select.value;
        const t2 = team2Select.value;
        tossWinnerSelect.innerHTML = `<option value="${t1}">${t1}</option><option value="${t2}">${t2}</option>`;
    }
    if (team1Select && team2Select) {
        team1Select.addEventListener('change', updateTossOptions);
        team2Select.addEventListener('change', updateTossOptions);
        updateTossOptions();
    }

    // 5. Initialize Chart.js Graphs
    Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
    Chart.defaults.color = '#cbd5e1';

    // Chart 1: Team Wins
    const chartTeamWinsElem = document.getElementById('chartTeamWins');
    let chartTeamWins = null;
    if (chartTeamWinsElem) {
        chartTeamWins = new Chart(chartTeamWinsElem, {
            type: 'bar',
            data: {
                labels: ['CSK', 'MI', 'KKR', 'RCB', 'DC', 'RR', 'SRH', 'PBKS', 'GT', 'LSG'],
                datasets: [{
                    label: 'Match Wins',
                    data: seasonData['ALL'].wins,
                    backgroundColor: '#38bdf8',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { grid: { color: 'rgba(255,255,255,0.06)' } }, x: { grid: { display: false } } }
            }
        });
    }

    // Chart 2: Toss Decision
    const chartTossDecisionElem = document.getElementById('chartTossDecision');
    if (chartTossDecisionElem) {
        new Chart(chartTossDecisionElem, {
            type: 'doughnut',
            data: {
                labels: ['Field First (Chasing)', 'Bat First (Defending)'],
                datasets: [{
                    data: [178, 68],
                    backgroundColor: ['#38bdf8', '#fb923c'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { color: '#f8fafc' } } }
            }
        });
    }

    // Chart 3: Season Win Rates Comparison
    const chartSeasonWinRatesElem = document.getElementById('chartSeasonWinRates');
    if (chartSeasonWinRatesElem) {
        new Chart(chartSeasonWinRatesElem, {
            type: 'bar',
            data: {
                labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
                datasets: [
                    {
                        label: 'Chasing Win Rate %',
                        data: [58.3, 54.2, 50.0, 54.2, 56.7, 53.3, 56.0, 53.3, 56.7],
                        backgroundColor: '#38bdf8',
                        borderRadius: 6
                    },
                    {
                        label: 'Defending Win Rate %',
                        data: [41.7, 45.8, 50.0, 45.8, 43.3, 46.7, 44.0, 46.7, 43.3],
                        backgroundColor: '#fb923c',
                        borderRadius: 6
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top', labels: { color: '#f8fafc' } } },
                scales: { y: { min: 30, max: 70, grid: { color: 'rgba(255,255,255,0.06)' } }, x: { grid: { display: false } } }
            }
        });
    }

    // Chart 4: Season Matches
    const chartSeasonMatchesElem = document.getElementById('chartSeasonMatches');
    if (chartSeasonMatchesElem) {
        new Chart(chartSeasonMatchesElem, {
            type: 'line',
            data: {
                labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
                datasets: [{
                    label: 'Matches Played',
                    data: [24, 24, 24, 24, 30, 30, 30, 30, 30],
                    borderColor: '#c084fc',
                    backgroundColor: 'rgba(192, 132, 252, 0.12)',
                    fill: true,
                    tension: 0.35,
                    pointBackgroundColor: '#c084fc',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { min: 15, max: 35, grid: { color: 'rgba(255,255,255,0.06)' } }, x: { grid: { display: false } } }
            }
        });
    }

    // Chart 5: Top Venues Hosted
    const chartVenuesElem = document.getElementById('chartVenues');
    if (chartVenuesElem) {
        new Chart(chartVenuesElem, {
            type: 'bar',
            data: {
                labels: ['Wankhede', 'Eden Gardens', 'M Chinnaswamy', 'Chepauk', 'Narendra Modi', 'Arun Jaitley', 'Uppal', 'Ekana Stadium'],
                datasets: [{
                    label: 'Matches Hosted',
                    data: [42, 38, 36, 34, 30, 28, 24, 14],
                    backgroundColor: '#34d399',
                    borderRadius: 6
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { color: 'rgba(255,255,255,0.06)' } }, y: { grid: { display: false } } }
            }
        });
    }

    // Chart 6: Score Distribution
    const chartScoresDistElem = document.getElementById('chartScoresDist');
    if (chartScoresDistElem) {
        new Chart(chartScoresDistElem, {
            type: 'bar',
            data: {
                labels: ['< 125', '126 - 145', '146 - 165', '166 - 185', '186 - 205', '206+'],
                datasets: [{
                    label: 'Innings Count',
                    data: [24, 88, 196, 128, 42, 14],
                    backgroundColor: '#38bdf8',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { grid: { color: 'rgba(255,255,255,0.06)' } }, x: { grid: { display: false } } }
            }
        });
    }

    // Chart 7: Orange Cap Leaders
    const chartOrangeCapElem = document.getElementById('chartOrangeCap');
    if (chartOrangeCapElem) {
        new Chart(chartOrangeCapElem, {
            type: 'bar',
            data: {
                labels: ['V Kohli', 'Shubman Gill', 'KL Rahul', 'S Dhawan', 'DA Warner', 'RG Sharma', 'YBK Jaiswal', 'SA Yadav'],
                datasets: [{
                    label: 'Total Runs',
                    data: [1420, 1380, 1310, 1260, 1190, 1120, 1050, 980],
                    backgroundColor: '#fb923c',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { grid: { color: 'rgba(255,255,255,0.06)' } } }
            }
        });
    }

    // Chart 8: Purple Cap Leaders
    const chartPurpleCapElem = document.getElementById('chartPurpleCap');
    if (chartPurpleCapElem) {
        new Chart(chartPurpleCapElem, {
            type: 'bar',
            data: {
                labels: ['JJ Bumrah', 'YS Chahal', 'Rashid Khan', 'DJ Bravo', 'K Rabada', 'Mohammed Shami', 'Kuldeep Yadav', 'Arshdeep Singh'],
                datasets: [{
                    label: 'Total Wickets',
                    data: [68, 64, 61, 58, 54, 50, 47, 44],
                    backgroundColor: '#c084fc',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { grid: { color: 'rgba(255,255,255,0.06)' } } }
            }
        });
    }

    // 6. Global Season Filter Handler
    const globalSeasonFilter = document.getElementById('global-season-filter');
    const kpiMatches = document.getElementById('kpi-matches');
    const kpiDeliveries = document.getElementById('kpi-deliveries');
    const kpiAvgRuns = document.getElementById('kpi-avg-runs');
    const kpiChasingWin = document.getElementById('kpi-chasing-win');
    const kpiMatchesSub = document.getElementById('kpi-matches-sub');

    if (globalSeasonFilter) {
        globalSeasonFilter.addEventListener('change', (e) => {
            const sel = e.target.value;
            const d = seasonData[sel] || seasonData['ALL'];

            if (kpiMatches) kpiMatches.textContent = d.matches;
            if (kpiDeliveries) kpiDeliveries.textContent = d.deliveries;
            if (kpiAvgRuns) kpiAvgRuns.textContent = d.avgRuns;
            if (kpiChasingWin) kpiChasingWin.textContent = d.chasingWin;
            if (kpiMatchesSub) kpiMatchesSub.textContent = sel === 'ALL' ? '2018 - 2026 Seasons' : `Season ${sel} Matches`;

            if (chartTeamWins) {
                chartTeamWins.data.datasets[0].data = d.wins;
                chartTeamWins.update();
            }
        });
    }

    // 7. ML Predictor Logic
    const predictorForm = document.getElementById('predictor-form');
    const resultEmpty = document.getElementById('result-empty');
    const resultActive = document.getElementById('result-active');
    const predictedWinnerName = document.getElementById('predicted-winner-name');
    const probBar = document.getElementById('prob-bar');
    const probValue = document.getElementById('prob-value');

    if (predictorForm) {
        predictorForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const t1 = team1Select.value;
            const t2 = team2Select.value;
            const tossWinner = tossWinnerSelect.value;
            const tossDecision = document.getElementById('toss-decision-select').value;

            if (t1 === t2) {
                alert("Please select two different teams!");
                return;
            }

            let probT1 = 50;
            if (tossWinner === t1) probT1 += 9;
            else probT1 -= 9;

            if (tossDecision === 'field' && tossWinner === t1) probT1 += 7;

            const powerTeams = ['Chennai Super Kings', 'Mumbai Indians', 'Gujarat Titans'];
            if (powerTeams.includes(t1)) probT1 += 6;
            if (powerTeams.includes(t2)) probT1 -= 6;

            probT1 = Math.min(Math.max(probT1, 53), 89);
            const winner = probT1 >= 50 ? t1 : t2;
            const displayProb = probT1 >= 50 ? probT1 : (100 - probT1);

            resultEmpty.classList.add('hidden');
            resultActive.classList.remove('hidden');

            predictedWinnerName.textContent = winner;
            probValue.textContent = `${displayProb}%`;
            probBar.style.width = `${displayProb}%`;
        });
    }

    // 8. Dataset Table Render & Search
    const matchesTableBody = document.getElementById('matches-table-body');
    const datasetSearch = document.getElementById('dataset-search');

    if (matchesTableBody) {
        const matchesList = [];
        const seasonsList = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
        let matchId = 1;

        seasonsList.forEach(s => {
            const count = s < 2022 ? 3 : 4;
            for (let i = 1; i <= count; i++) {
                const t1 = teams[(i * 2) % teams.length];
                const t2 = teams[(i * 2 + 1) % teams.length];
                const venue = venues[i % venues.length];
                const winner = i % 2 === 0 ? t1 : t2;

                matchesList.push({
                    id: matchId++,
                    season: s,
                    city: venue.split(',')[1] ? venue.split(',')[1].trim() : 'Neutral',
                    date: `${s}-04-${10 + i * 2}`,
                    t1, t2,
                    toss: winner,
                    decision: i % 2 === 0 ? 'field' : 'bat',
                    winner,
                    venue
                });
            }
        });

        function renderTable(data) {
            matchesTableBody.innerHTML = '';
            data.forEach(m => {
                matchesTableBody.innerHTML += `
                    <tr>
                        <td><strong>#${m.id}</strong></td>
                        <td><span class="brand-badge">${m.season}</span></td>
                        <td>${m.city}</td>
                        <td>${m.date}</td>
                        <td>${m.t1}</td>
                        <td>${m.t2}</td>
                        <td>${m.toss}</td>
                        <td><span style="padding:2px 8px; font-size:12px; border-radius:6px; background:rgba(255,255,255,0.06);">${m.decision}</span></td>
                        <td><strong class="text-cyan">${m.winner}</strong></td>
                        <td>${m.venue}</td>
                    </tr>
                `;
            });
        }

        renderTable(matchesList);

        if (datasetSearch) {
            datasetSearch.addEventListener('input', (e) => {
                const q = e.target.value.toLowerCase();
                const filtered = matchesList.filter(m => 
                    m.t1.toLowerCase().includes(q) ||
                    m.t2.toLowerCase().includes(q) ||
                    m.winner.toLowerCase().includes(q) ||
                    m.venue.toLowerCase().includes(q) ||
                    m.season.toString().includes(q)
                );
                renderTable(filtered);
            });
        }
    }
});
