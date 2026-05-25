const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(express.static('public'));

const FILE = 'reports.json';

if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, '[]');
}

function getReports() {
    return JSON.parse(fs.readFileSync(FILE));
}

function saveReports(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}
app.get('/api/reports', (req, res) => {
    res.json(getReports());
});

app.post('/api/report', (req, res) => {

    const reports = getReports();

    const newReport = {
        id: Date.now(),
        ...req.body,
        status: 'Reported',
        rescueOrg: 'PawRescue NGO',
        eta: '15 mins',
        createdAt: new Date()
    };

    reports.push(newReport);
    saveReports(reports);

    res.json({
        success: true,
        report: newReport
    });
});
app.post('/api/update/:id', (req, res) => {

    const reports = getReports();

    const report = reports.find(r => r.id == req.params.id);

    if (report) {
        report.status = req.body.status;
        saveReports(reports);
    }

    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`AART server running on http://localhost:${PORT}`);
});