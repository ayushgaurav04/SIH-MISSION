
        // Sample student data with risk calculations
        const studentsData = [
            {
                id: 'STU001',
                name: 'Aarav Sharma',
                class: '10',
                attendance: 45,
                academic: 38,
                riskScore: 78,
                riskLevel: 'critical',
                factors: ['Low Attendance', 'Poor Grades', 'Financial Issues'],
                lastAssessment: '2 days ago'
            },
            {
                id: 'STU002',
                name: 'Priya Patel',
                class: '9',
                attendance: 65,
                academic: 52,
                riskScore: 62,
                riskLevel: 'warning',
                factors: ['Irregular Attendance', 'Declining Grades'],
                lastAssessment: '1 day ago'
            },
            {
                id: 'STU003',
                name: 'Rohan Kumar',
                class: '11',
                attendance: 72,
                academic: 68,
                riskScore: 45,
                riskLevel: 'warning',
                factors: ['Recent Absence Spike'],
                lastAssessment: '3 days ago'
            },
            {
                id: 'STU004',
                name: 'Ananya Singh',
                class: '10',
                attendance: 88,
                academic: 85,
                riskScore: 22,
                riskLevel: 'safe',
                factors: [],
                lastAssessment: '1 week ago'
            },
            {
                id: 'STU005',
                name: 'Arjun Verma',
                class: '12',
                attendance: 42,
                academic: 45,
                riskScore: 82,
                riskLevel: 'critical',
                factors: ['Chronic Absenteeism', 'Failed Tests', 'Behavioral Issues'],
                lastAssessment: 'Today'
            },
            {
                id: 'STU006',
                name: 'Kavya Reddy',
                class: '9',
                attendance: 91,
                academic: 89,
                riskScore: 18,
                riskLevel: 'safe',
                factors: [],
                lastAssessment: '5 days ago'
            },
            {
                id: 'STU007',
                name: 'Vikram Malhotra',
                class: '11',
                attendance: 58,
                academic: 61,
                riskScore: 55,
                riskLevel: 'warning',
                factors: ['Attendance Drop', 'Fee Pending'],
                lastAssessment: '2 days ago'
            },
            {
                id: 'STU008',
                name: 'Neha Gupta',
                class: '10',
                attendance: 35,
                academic: 28,
                riskScore: 89,
                riskLevel: 'critical',
                factors: ['Severe Attendance Issues', 'Multiple Failed Subjects', 'No Parent Contact'],
                lastAssessment: 'Today'
            }
        ];

        let filteredStudents = [...studentsData];
        let currentView = 'list';

        // Initialize the dashboard
        function initDashboard() {
            updateStatistics();
            renderStudents();
            setupEventListeners();
            startRealTimeUpdates();
        }

        // Update statistics
        function updateStatistics() {
            const critical = studentsData.filter(s => s.riskLevel === 'critical').length;
            const warning = studentsData.filter(s => s.riskLevel === 'warning').length;
            const safe = studentsData.filter(s => s.riskLevel === 'safe').length;
            
            document.getElementById('criticalCount').textContent = critical;
            document.getElementById('warningCount').textContent = warning;
            document.getElementById('safeCount').textContent = safe;
            document.getElementById('totalCount').textContent = studentsData.length;
        }

        // Render students list
        function renderStudents() {
            const container = document.getElementById('studentsContainer');
            container.innerHTML = '';

            filteredStudents.forEach(student => {
                const card = createStudentCard(student);
                container.appendChild(card);
            });

            if (filteredStudents.length === 0) {
                container.innerHTML = '<div style="text-align: center; padding: 40px; color: #7f8c8d;">No students match the selected filters</div>';
            }
        }

        // Create student card
        function createStudentCard(student) {
            const card = document.createElement('div');
            card.className = `student-card ${student.riskLevel}`;
            card.onclick = () => showStudentDetails(student);

            const initials = student.name.split(' ').map(n => n[0]).join('');
            
            card.innerHTML = `
                <div class="student-info">
                    <div class="student-avatar ${student.riskLevel}">${initials}</div>
                    <div class="student-details">
                        <div class="student-name">${student.name}</div>
                        <div class="student-meta">
                            <span>ID: ${student.id}</span>
                            <span>Class: ${student.class}</span>
                            <span>Last Check: ${student.lastAssessment}</span>
                        </div>
                        <div class="risk-factors">
                            ${student.factors.map(f => `<span class="risk-tag">${f}</span>`).join('')}
                        </div>
                    </div>
                </div>
                <div class="student-metrics">
                    <div class="metric">
                        <div class="metric-value">${student.attendance}%</div>
                        <div class="metric-label">Attendance</div>
                    </div>
                    <div class="metric">
                        <div class="metric-value">${student.academic}%</div>
                        <div class="metric-label">Academic</div>
                    </div>
                </div>
                <div class="risk-score">
                    <div class="risk-value ${student.riskLevel}">${student.riskScore}%</div>
                    <div class="risk-label">Risk Score</div>
                </div>
                <div class="action-buttons">
                    <button class="action-btn primary" onclick="event.stopPropagation(); quickIntervention('${student.id}')">Intervene</button>
                    <button class="action-btn secondary" onclick="event.stopPropagation(); sendAlert('${student.id}')">Alert</button>
                </div>
            `;

            return card;
        }

        // Show student details modal
        function showStudentDetails(student) {
            document.getElementById('modalStudentName').textContent = student.name;
            document.getElementById('modalStudentId').textContent = student.id;
            document.getElementById('modalClass').textContent = `Class ${student.class}`;
            document.getElementById('modalAttendance').textContent = `${student.attendance}%`;
            document.getElementById('modalAcademic').textContent = `${student.academic}%`;
            document.getElementById('modalRiskScore').textContent = `${student.riskScore}%`;
            document.getElementById('modalLastAssessment').textContent = student.lastAssessment;

            // Generate interventions based on risk factors
            const interventions = generateInterventions(student);
            const interventionList = document.getElementById('interventionList');
            interventionList.innerHTML = interventions.map(i => `
                <li class="intervention-item">
                    <span class="intervention-icon">${i.icon}</span>
                    <span>${i.text}</span>
                </li>
            `).join('');

            document.getElementById('studentModal').classList.add('active');
        }

        // Generate interventions based on student data
     function generateInterventions(student) {
    const interventions = [];
    
    if (student.attendance < 50) {
        interventions.push({
            icon: '📞',
            text: 'Contact parents immediately about attendance'
        });
        interventions.push({
            icon: '🚌',
            text: 'Arrange transportation support if needed'
        });
    }

    return interventions;
}
