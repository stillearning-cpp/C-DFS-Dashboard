        document.addEventListener('DOMContentLoaded', function() {

            // ==============================================================
            // 1. CHART.JS – Grafik di Landing (gapChart)
            // ==============================================================
            const ctx = document.getElementById('gapChart').getContext('2d');
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['AI/ML', 'Cloud', 'Data Sci', 'IoT', 'Cybersec'],
                    datasets: [{
                        label: 'Gap Kompetensi',
                        data: [30, 45, 60, 20, 50],
                        backgroundColor: 'rgba(29, 78, 216, 0.7)',
                        borderColor: '#1d4ed8',
                        borderWidth: 1
                    }, {
                        label: 'Future Skills',
                        data: [70, 65, 80, 55, 75],
                        backgroundColor: 'rgba(22, 163, 74, 0.7)',
                        borderColor: '#16a34a',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: true,
                            labels: { boxWidth: 12, font: { size: 9, family: 'Inter' } }
                        }
                    },
                    scales: {
                        y: { beginAtZero: true, max: 100, ticks: { font: { size: 8 } } },
                        x: { ticks: { font: { size: 9 } } }
                    }
                }
            });

            // ==============================================================
            // 2. DATE PICKER – Batas 7 hari
            // ==============================================================
            function setupDatePickers() {
                const today = new Date();
                const sevenDaysAgo = new Date(today);
                sevenDaysAgo.setDate(today.getDate() - 7);

                const formatDate = (d) => d.toISOString().split('T')[0];
                const minDate = formatDate(sevenDaysAgo);
                const maxDate = formatDate(today);

                document.querySelectorAll('input[type="date"]').forEach(input => {
                    input.setAttribute('min', minDate);
                    input.setAttribute('max', maxDate);
                    if (input.id.includes('Start') || input.id.includes('start') || input.id === 'industriDate') {
                        input.value = formatDate(sevenDaysAgo);
                    } else if (input.id.includes('End') || input.id.includes('end')) {
                        input.value = formatDate(today);
                    } else {
                        input.value = formatDate(today);
                    }
                });

                document.querySelectorAll('.date-picker').forEach(picker => {
                    const inputs = picker.querySelectorAll('input[type="date"]');
                    if (inputs.length === 2) {
                        const startInput = inputs[0];
                        const endInput = inputs[1];
                        startInput.addEventListener('change', function() {
                            if (this.value > endInput.value) {
                                endInput.value = this.value;
                            }
                        });
                        endInput.addEventListener('change', function() {
                            if (this.value < startInput.value) {
                                startInput.value = this.value;
                            }
                        });
                    }
                });
            }
            setupDatePickers();

            // ==============================================================
            // 3. TOAST NOTIFICATION
            // ==============================================================
            function showToast(message) {
                const toast = document.getElementById('toast');
                document.getElementById('toastMessage').textContent = message;
                toast.classList.add('show');
                clearTimeout(toast._timeout);
                toast._timeout = setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }

            // ==============================================================
            // 4. DOWNLOAD FUNGSI
            // ==============================================================
            document.getElementById('unduhRekomendasiBtn').addEventListener('click', function(e) {
                e.preventDefault();
                const content = '=== REKOMENDASI KURIKULUM C-DFS ===\n\n' +
                    'Tanggal: ' + new Date().toLocaleDateString('id-ID') + '\n\n' +
                    'Mata Kuliah Direkomendasikan: 18\n' +
                    'Modul Pembelajaran: 36\n' +
                    'Materi / Topik: 142\n' +
                    'Tingkat Kesesuaian: 76%\n\n' +
                    '--- Daftar Rekomendasi ---\n' +
                    '1. Data Analytics - Sangat Tinggi\n' +
                    '2. Machine Learning Fundamentals - Sangat Tinggi\n' +
                    '3. Cybersecurity Essentials - Tinggi\n' +
                    '4. UI/UX Design - Tinggi\n' +
                    '5. Cloud Computing - Tinggi\n\n' +
                    '--- Sumber Data ---\n' +
                    'LinkedIn, JobStreet, Glints, WEF Future of Jobs Report 2023';
                downloadFile(content, 'rekomendasi_kurikulum.txt', 'text/plain');
                showToast('Rekomendasi berhasil diunduh!');
            });

            document.getElementById('unduhLaporanBtn').addEventListener('click', function(e) {
                e.preventDefault();
                const content = '=== LAPORAN C-DFS ===\n\n' +
                    'Total Laporan: 24\n' +
                    'Total Unduhan: 152\n' +
                    'Pengguna Aktif: 38\n' +
                    'Ukuran Data: 1.48 GB\n\n' +
                    '--- Daftar Laporan Terbaru ---\n' +
                    '1. Kebutuhan Industri Sektor Teknologi Informasi\n' +
                    '2. Analisis Gap Kompetensi 2025\n' +
                    '3. Future Skills Forecasting 2025-2030\n' +
                    '4. Rekomendasi Kurikulum Prodi SI\n' +
                    '5. Tracer Study Lulusan 2021-2023\n\n' +
                    '--- Sumber Data ---\n' +
                    'JobStreet, LinkedIn, Glints, Karir.com, BPS, WEF Future of Jobs Report 2023';
                downloadFile(content, 'laporan_c-dfs.txt', 'text/plain');
                showToast('Laporan berhasil diunduh!');
            });

            document.querySelectorAll('.btn-download-report').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const reportName = this.getAttribute('data-report') || 'Laporan';
                    const content = '=== LAPORAN: ' + reportName + ' ===\n\n' +
                        'Diupload oleh: ' + (this.closest('tr').querySelector('td:nth-child(5)')?.textContent ||
                            'Admin PT') + '\n' +
                        'Tanggal: ' + (this.closest('tr').querySelector('td:nth-child(4)')?.textContent ||
                            new Date().toLocaleDateString('id-ID')) + '\n\n' +
                        '--- Detail Laporan ---\n' +
                        'Jenis: ' + (this.closest('tr').querySelector('td:nth-child(2)')?.textContent || 'Umum') +
                        '\n' +
                        'Periode: ' + (this.closest('tr').querySelector('td:nth-child(3)')?.textContent || '-') +
                        '\n\n' +
                        'Laporan ini berisi analisis komprehensif mengenai ' + reportName +
                        '.\nData disusun berdasarkan sumber terpercaya dan dapat digunakan untuk pengambilan keputusan.';
                    downloadFile(content, reportName.replace(/\s+/g, '_') + '.txt', 'text/plain');
                    showToast('Laporan "' + reportName + '" berhasil diunduh!');
                });
            });

            document.getElementById('eksporSekarangBtn').addEventListener('click', function(e) {
                e.preventDefault();
                const includeChart = document.getElementById('includeChart').checked;
                const includeSummary = document.getElementById('includeSummary').checked;
                let content = '=== EKSPOR DATA C-DFS ===\n\n' +
                    'Tanggal Ekspor: ' + new Date().toLocaleString('id-ID') + '\n' +
                    'Sertakan Grafik: ' + (includeChart ? 'Ya' : 'Tidak') + '\n' +
                    'Sertakan Ringkasan: ' + (includeSummary ? 'Ya' : 'Tidak') + '\n\n' +
                    '--- Data Ekspor ---\n' +
                    'Total Laporan: 24\n' +
                    'Total Unduhan: 152\n' +
                    'Pengguna Aktif: 38\n' +
                    'Ukuran Data: 1.48 GB\n\n' +
                    '--- Ringkasan ---\n' +
                    'Keselarasan Kurikulum: 70%\n' +
                    'Kompetensi Industri: 120\n' +
                    'Future Skills: 50\n' +
                    'Rekomendasi Kurikulum: 18\n\n' +
                    '--- Sumber Data ---\n' +
                    'JobStreet, LinkedIn, Glints, Karir.com, BPS, WEF Future of Jobs Report 2023';
                downloadFile(content, 'ekspor_data_c-dfs.txt', 'text/plain');
                showToast('Data berhasil diekspor!');
            });

            function downloadFile(content, filename, mimeType) {
                const blob = new Blob([content], { type: mimeType + ';charset=utf-8' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(link.href);
            }

            // ==============================================================
            // 5. TOGGLE LANDING / AUTH / DASHBOARD
            // ==============================================================
            const landingContainer = document.getElementById('landingContainer');
            const authContainer = document.getElementById('authContainer');
            const dashboardContainer = document.getElementById('dashboardContainer');

            function showLanding() {
                landingContainer.classList.remove('hidden');
                authContainer.classList.remove('active');
                dashboardContainer.classList.remove('active');
                setMode('register');
                document.getElementById('global-stepper').classList.remove('hidden-stepper');
                document.querySelectorAll('.user-profile').forEach(el => el.classList.remove('show'));
            }

            function showAuth() {
                landingContainer.classList.add('hidden');
                authContainer.classList.add('active');
                dashboardContainer.classList.remove('active');
                setMode('register');
                document.querySelectorAll('.user-profile').forEach(el => el.classList.remove('show'));
            }

            function showDashboard() {
                landingContainer.classList.add('hidden');
                authContainer.classList.remove('active');
                dashboardContainer.classList.add('active');
                initDashboardCharts();
                setTimeout(jalankanAnimasiAngka, 200);
                const name = sessionStorage.getItem('c-dfs_user_name') || 'Admin PT';
                document.querySelectorAll('.user-name').forEach(el => el.textContent = name);
                document.querySelectorAll('.user-profile').forEach(el => el.classList.remove('show'));
                setupDatePickers();
            }

            document.getElementById('landingLoginBtn').addEventListener('click', showAuth);
            document.getElementById('heroExploreBtn').addEventListener('click', showAuth);
            document.getElementById('backToLandingBtn').addEventListener('click', showLanding);

            // ==============================================================
            // 6. AUTH STATE & NAVIGATION
            // ==============================================================
            const state = {
                currentStep: 1,
                mode: 'register',
                name: '',
                email: '',
                instansi: '',
                role: ''
            };

            const btnBack = document.getElementById('btn-back');
            const displayEmail = document.getElementById('displayEmail');
            const otpInputs = document.querySelectorAll('.otp-input');
            const stepperEl = document.getElementById('global-stepper');

            function goToStep(stepNumber) {
                state.currentStep = stepNumber;
                document.querySelectorAll('.auth-mode-content').forEach(el => el.classList.remove('active'));
                const target = document.getElementById(`view-step-${stepNumber}`);
                if (target) target.classList.add('active');

                for (let i = 1; i <= 4; i++) {
                    const indicator = document.getElementById(`step-indicator-${i}`);
                    if (!indicator) continue;
                    const circle = indicator.querySelector('.v-step-circle');
                    if (i < stepNumber) {
                        indicator.className = 'v-step completed';
                        circle.innerHTML = '<i class="fa-solid fa-check"></i>';
                    } else if (i === stepNumber) {
                        indicator.className = 'v-step active';
                        circle.innerText = i;
                    } else {
                        indicator.className = 'v-step';
                        circle.innerText = i;
                    }
                }

                if (stepNumber === 1 || stepNumber === 4) btnBack.style.visibility = 'hidden';
                else btnBack.style.visibility = 'visible';

                if (stepNumber === 3) displayEmail.innerText = state.email || 'email@domain.com';
            }

            function setMode(mode) {
                state.mode = mode;
                document.querySelectorAll('.auth-mode-content').forEach(el => el.classList.remove('active'));

                if (mode === 'login') {
                    document.getElementById('view-login').classList.add('active');
                    stepperEl.classList.add('hidden-stepper');
                    btnBack.style.visibility = 'hidden';
                } else {
                    stepperEl.classList.remove('hidden-stepper');
                    goToStep(1);
                }
            }

            document.getElementById('switchToLogin').addEventListener('click', (e) => {
                e.preventDefault();
                setMode('login');
            });
            document.getElementById('switchToRegister').addEventListener('click', (e) => {
                e.preventDefault();
                setMode('register');
            });

            btnBack.addEventListener('click', () => {
                if (state.mode === 'register' && state.currentStep > 1 && state.currentStep < 4) {
                    goToStep(state.currentStep - 1);
                }
            });

            document.getElementById('formRegister').addEventListener('submit', function(e) {
                e.preventDefault();
                state.name = document.getElementById('regName').value.trim();
                state.email = document.getElementById('userEmail').value.trim();
                state.instansi = document.getElementById('regInstansi').value.trim();
                if (!state.name || !state.email || !state.instansi) {
                    alert('Harap isi semua field.');
                    return;
                }
                goToStep(2);
            });

            document.getElementById('formRole').addEventListener('submit', function(e) {
                e.preventDefault();
                const selected = document.querySelector('input[name="role"]:checked');
                if (selected) {
                    const label = document.querySelector(`label[for="${selected.id}"] h4`);
                    state.role = label ? label.innerText : selected.id;
                } else {
                    state.role = 'Administrator PT';
                }
                goToStep(3);
            });

            otpInputs.forEach((input, index) => {
                input.addEventListener('input', function() {
                    this.value = this.value.replace(/[^0-9]/g, '');
                    if (this.value.length === 1 && index < otpInputs.length - 1) {
                        otpInputs[index + 1].focus();
                    }
                });
                input.addEventListener('keydown', function(e) {
                    if (e.key === 'Backspace' && this.value === '' && index > 0) {
                        otpInputs[index - 1].focus();
                    }
                });
            });

            document.getElementById('formVerify').addEventListener('submit', function(e) {
                e.preventDefault();
                const otpCode = Array.from(otpInputs).map(inp => inp.value).join('');
                if (otpCode.length < 4) {
                    alert('Harap isi lengkap 4 digit kode OTP Anda.');
                    return;
                }
                sessionStorage.setItem('c-dfs_user_name', state.name);
                sessionStorage.setItem('c-dfs_user_email', state.email);
                sessionStorage.setItem('c-dfs_user_instansi', state.instansi);
                sessionStorage.setItem('c-dfs_user_role', state.role);
                showDashboard();
            });

            document.getElementById('formLogin').addEventListener('submit', function(e) {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value.trim();
                const pass = document.getElementById('loginPassword').value.trim();
                if (!email || !pass) {
                    alert('Harap isi email dan kata sandi.');
                    return;
                }
                sessionStorage.setItem('c-dfs_user_name', email.split('@')[0]);
                showDashboard();
            });

            document.querySelector('.btn-google').addEventListener('click', function() {
                alert('🔵 Login dengan Google (simulasi)');
            });

            document.getElementById('gotoDashboardBtn').addEventListener('click', function() {
                showDashboard();
            });

            // ==============================================================
            // 7. DROPDOWN LOGOUT
            // ==============================================================
            document.querySelectorAll('.user-profile').forEach(profile => {
                const chevron = profile.querySelector('.fa-chevron-down');
                if (chevron) {
                    chevron.addEventListener('click', function(e) {
                        e.stopPropagation();
                        profile.classList.toggle('show');
                    });
                }
                const avatar = profile.querySelector('.avatar');
                const nameSpan = profile.querySelector('.user-name');
                if (avatar) avatar.addEventListener('click', function(e) { e.stopPropagation();
                    profile.classList.toggle('show'); });
                if (nameSpan) nameSpan.addEventListener('click', function(e) { e.stopPropagation();
                    profile.classList.toggle('show'); });
            });

            document.addEventListener('click', function() {
                document.querySelectorAll('.user-profile').forEach(el => el.classList.remove('show'));
            });

            document.querySelectorAll('.logout-btn, #logoutBtn').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    sessionStorage.removeItem('c-dfs_user_name');
                    sessionStorage.removeItem('c-dfs_user_email');
                    sessionStorage.removeItem('c-dfs_user_instansi');
                    sessionStorage.removeItem('c-dfs_user_role');
                    showLanding();
                    document.querySelectorAll('.user-profile').forEach(el => el.classList.remove('show'));
                });
            });

            // ==============================================================
            // 8. DASHBOARD CHARTS
            // ==============================================================
            let dashboardChartsInited = false;

            function initDashboardCharts() {
                if (dashboardChartsInited) return;
                dashboardChartsInited = true;

                new Chart(document.getElementById('alignmentDonutChart').getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Sudah Selaras', 'Sedang Dikembangkan', 'Perlu Ditingkatkan'],
                        datasets: [{ data: [70, 20, 10], backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                            borderWidth: 0 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, cutout: '75%', rotation: -90,
                        plugins: { legend: { display: false } } }
                });

                new Chart(document.getElementById('skillsBarChart').getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: ['Digital Marketing', 'Data Analysis', 'Excel', 'Communication', 'Project Mgmt'],
                        datasets: [{ data: [4892, 4231, 3987, 3452, 2987], backgroundColor: '#2563eb',
                            borderRadius: 6, barPercentage: 0.6 }]
                    },
                    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                        plugins: { legend: { display: false } }, scales: { x: { grid: { display: true } },
                            y: { grid: { display: false } } } }
                });

                new Chart(document.getElementById('sourceDonutChart').getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['JobStreet', 'LinkedIn', 'Glints', 'Karir.com'],
                        datasets: [{ data: [48.2, 30.4, 15.4, 6.0], backgroundColor: ['#2563eb', '#0ea5e9',
                                '#fbbf24', '#c026d3'
                            ], borderWidth: 0 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, cutout: '75%',
                        plugins: { legend: { position: 'right' } } }
                });

                new Chart(document.getElementById('gapDonutChart').getContext('2d'), {
                    type: 'doughnut',
                    data: { labels: ['Gap', 'Sesuai'], datasets: [{ data: [51.7, 48.3],
                            backgroundColor: ['#ef4444', '#10b981'], borderWidth: 0 }] },
                    options: { responsive: true, maintainAspectRatio: false, cutout: '75%', rotation: -90,
                        plugins: { legend: { display: false } } }
                });

                const chartDataLabels = {
                    id: 'chartDataLabels',
                    afterDatasetsDraw(chart) {
                        const ctx = chart.ctx;
                        ctx.font = 'bold 12px Inter';
                        ctx.fillStyle = 'white';
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        chart.data.datasets.forEach((dataset, i) => {
                            chart.getDatasetMeta(i).data.forEach((bar, index) => {
                                if (dataset.data[index] > 0) ctx.fillText(dataset.data[index] + '%', bar
                                    .x - (bar.width / 2), bar.y);
                            });
                        });
                    }
                };

                new Chart(document.getElementById('gapStackedBarChart').getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: ['Digital', 'Data', 'Marketing', 'Business', 'Soft Skills'],
                        datasets: [
                            { label: 'Sesuai', data: [60, 45, 50, 55, 70], backgroundColor: '#10b981',
                                barPercentage: 0.6 },
                            { label: 'Gap', data: [40, 55, 50, 45, 30], backgroundColor: '#ef4444',
                                barPercentage: 0.6 }
                        ]
                    },
                    plugins: [chartDataLabels],
                    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                        plugins: { legend: { display: false } }, scales: { x: { stacked: true, max: 100,
                                display: false }, y: { stacked: true, grid: { display: false } } } }
                });

                new Chart(document.getElementById('trendLineChart').getContext('2d'), {
                    type: 'line',
                    data: {
                        labels: ['2025', '2026', '2027', '2028', '2029', '2030'],
                        datasets: [
                            { label: 'AI & Big Data', data: [38, 48, 56, 61, 65, 71.8], borderColor: '#2563eb',
                                backgroundColor: '#2563eb', borderWidth: 2, pointRadius: 3, tension: 0.3 },
                            { label: 'Cybersecurity', data: [28, 38, 46, 52, 57, 61.3], borderColor: '#10b981',
                                backgroundColor: '#10b981', borderWidth: 2, pointRadius: 3, tension: 0.3 },
                            { label: 'Green Economy', data: [22, 31, 40, 47, 51, 58.7], borderColor: '#f59e0b',
                                backgroundColor: '#f59e0b', borderWidth: 2, pointRadius: 3, tension: 0.3 },
                            { label: 'Digital Marketing', data: [15, 24, 32, 38, 43, 52.4], borderColor: '#8b5cf6',
                                backgroundColor: '#8b5cf6', borderWidth: 2, pointRadius: 3, tension: 0.3 }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'top',
                                labels: { boxWidth: 8, usePointStyle: true, font: { size: 11,
                                        family: 'Inter' } }
                            }
                        },
                        scales: {
                            y: { beginAtZero: true, max: 80, ticks: { callback: function(value) { return value +
                                        '%'; } }, grid: { color: '#f1f5f9' } },
                            x: { grid: { display: false } }
                        }
                    }
                });

                new Chart(document.getElementById('domainRadarChart').getContext('2d'), {
                    type: 'radar',
                    data: {
                        labels: ['Data & Analytics', 'Software Development', 'Cybersecurity',
                            'Business & Management', 'Digital Skills & Tools'
                        ],
                        datasets: [{ label: 'Tingkat Kecocokan', data: [54, 75, 60, 62, 60],
                            backgroundColor: 'rgba(29, 78, 216, 0.2)', borderColor: '#1d4ed8',
                            pointBackgroundColor: '#1d4ed8', borderWidth: 2 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, scales: { r: { beginAtZero: true,
                                max: 100, ticks: { font: { size: 9 } }, grid: { color: '#e2e8f0' } } },
                        plugins: { legend: { display: false } } }
                });

                new Chart(document.getElementById('kurikulumVsIndustriChart').getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: ['Data & Analytics', 'Software Development', 'Cybersecurity',
                            'Business & Management', 'Digital Skills & Tools'
                        ],
                        datasets: [
                            { label: 'Kurikulum', data: [58, 62, 54, 48, 42],
                                backgroundColor: 'rgba(29, 78, 216, 0.7)', borderColor: '#1d4ed8',
                                borderWidth: 1 },
                            { label: 'Industri', data: [75, 68, 62, 58, 54],
                                backgroundColor: 'rgba(16, 185, 129, 0.7)', borderColor: '#10b981',
                                borderWidth: 1 }
                        ]
                    },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
                        scales: { y: { beginAtZero: true, max: 100, ticks: { callback: function(value) { return value +
                                        '%'; } } }, x: { grid: { display: false } } } }
                });

                new Chart(document.getElementById('tracerDonutChart').getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Bekerja', 'Melanjutkan Studi', 'Berwirausaha', 'Belum Bekerja'],
                        datasets: [{ data: [74.18, 14.22, 5.47, 6.12],
                            backgroundColor: ['#10b981', '#f59e0b', '#8b5cf6', '#ef4444'], borderWidth: 0 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, cutout: '70%',
                        plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
                });

                new Chart(document.getElementById('waitingTimeChart').getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: ['0 - 3 bulan', '4 - 6 bulan', '7 - 12 bulan', '> 12 bulan'],
                        datasets: [{ label: 'Persentase', data: [34.5, 28.9, 23.1, 13.5],
                            backgroundColor: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'], borderRadius: 4 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
                        scales: { y: { beginAtZero: true, max: 40, ticks: { callback: function(value) { return value +
                                        '%'; } } } } }
                });

                new Chart(document.getElementById('kesesuaianDonutChart').getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Sesuai', 'Cukup Sesuai', 'Tidak Sesuai'],
                        datasets: [{ data: [85.1, 11.5, 2.4], backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                            borderWidth: 0 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, cutout: '75%', rotation: -90,
                        plugins: { legend: { display: false } } }
                });

                new Chart(document.getElementById('satisfactionChart').getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: ['1', '2', '3', '4', '5'],
                        datasets: [{ label: 'Persentase', data: [0.5, 1.6, 8.1, 34.5, 55.3],
                            backgroundColor: ['#fca5a5', '#f87171', '#fbbf24', '#60a5fa', '#34d399'],
                        borderRadius: 4 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
                        scales: { y: { beginAtZero: true, max: 60, ticks: { callback: function(value) { return value +
                                        '%'; } } }, x: { grid: { display: false } } } }
                });

                new Chart(document.getElementById('laporanTrendChart').getContext('2d'), {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
                        datasets: [
                            { label: 'Laporan Dibuat', data: [8, 6, 10, 12, 9, 14, 11, 16, 13, 18, 15, 20],
                                borderColor: '#1d4ed8', backgroundColor: 'rgba(29, 78, 216, 0.1)', fill: true,
                                tension: 0.3, pointRadius: 3 },
                            { label: 'Laporan Unduh', data: [5, 7, 8, 10, 12, 15, 14, 18, 16, 22, 19, 25],
                                borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', fill: true,
                                tension: 0.3, pointRadius: 3 }
                        ]
                    },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
                        scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } }, x: { grid: { display: false } } } }
                });

                new Chart(document.getElementById('laporanDonutChart').getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Kebutuhan Industri', 'Analisis Gap', 'Future Skills', 'Rekomendasi Kurikulum',
                            'Tracer Study'
                        ],
                        datasets: [{ data: [6, 5, 4, 5, 4],
                            backgroundColor: ['#2563eb', '#f59e0b', '#10b981', '#8b5cf6', '#ef4444'],
                            borderWidth: 0 }]
                    },
                    options: { responsive: true, maintainAspectRatio: false, cutout: '70%',
                        plugins: { legend: { position: 'bottom', labels: { font: { size: 10 } } } } }
                });
            }

            // ==============================================================
            // 9. ANIMASI ANGKA STATISTIK
            // ==============================================================
            function jalankanAnimasiAngka() {
                const statValues = document.querySelectorAll('.view-section.active .num-animate');
                statValues.forEach(stat => {
                    let textNode = stat.childNodes[0];
                    let text = textNode.nodeValue;
                    if (!text) return;

                    let isCurrency = text.includes('Rp');
                    let isPercent = text.includes('%');
                    let isDecimal = text.includes(',');

                    let endValue = parseFloat(text.replace(/[^0-9,]/g, '').replace(',', '.'));

                    if (!isNaN(endValue)) {
                        let startTime = null;
                        const step = (timestamp) => {
                            if (!startTime) startTime = timestamp;
                            const progress = Math.min((timestamp - startTime) / 1000, 1);
                            const easeOutQuad = progress * (2 - progress);
                            let currentVal = easeOutQuad * endValue;

                            let formattedVal = "";
                            if (isDecimal) {
                                formattedVal = currentVal.toFixed(1).replace('.', ',');
                            } else {
                                formattedVal = Math.floor(currentVal).toLocaleString('id-ID');
                            }

                            textNode.nodeValue = (isCurrency ? 'Rp ' : '') + formattedVal + (isPercent ? '%' :
                                '') + " ";

                            if (progress < 1) window.requestAnimationFrame(step);
                            else {
                                textNode.nodeValue = (isCurrency ? 'Rp ' : '') + (isDecimal ? endValue.toFixed(
                                    1).replace('.', ',') : endValue.toLocaleString('id-ID')) + (
                                    isPercent ? '%' : '') + " ";
                            }
                        };
                        window.requestAnimationFrame(step);
                    }
                });
            }

            // ==============================================================
            // 10. NAVIGASI MENU DASHBOARD
            // ==============================================================
            const navItems = document.querySelectorAll('.sidebar-nav .nav-item[data-target]');
            const viewSections = document.querySelectorAll('.view-section');

            navItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    document.querySelectorAll('.sidebar-nav .nav-item').forEach(nav => nav.classList.remove(
                    'active'));
                    this.classList.add('active');

                    viewSections.forEach(section => section.classList.remove('active'));

                    const targetId = this.getAttribute('data-target');
                    document.getElementById(targetId).classList.add('active');

                    jalankanAnimasiAngka();
                    document.querySelectorAll('.user-profile').forEach(el => el.classList.remove('show'));
                });
            });

            // ==============================================================
            // 11. INISIALISASI
            // ==============================================================
            showLanding();

            if (window.location.search.includes('dashboard')) {
                showDashboard();
            }

            if (window.location.search.includes('login')) {
                showAuth();
                setMode('login');
            }

        });
