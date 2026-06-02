import Chart from 'chart.js/auto';

import jsonData from './data.json';

const dataSensor = jsonData.datasensorreport[0].sensordata;

const labelWaktu = dataSensor.map(item => item.timestamp.split('T')[0]);
const dataSuhu = dataSensor.map(item => item.temperature);
const dataKelembapan = dataSensor.map(item => item.humidity);
const dataTekanan = dataSensor.map(item => item.pressure);

new Chart(document.getElementById('chartSuhu'), {
    type: 'line',
    data: {
        labels: labelWaktu,
        datasets: [{
            label: 'Temperature (°C)',
            data: dataSuhu,
            borderColor: 'red',
            backgroundColor: 'rgba(255, 0, 0, 0.1)',
            borderWidth: 2,
            tension: 0.3
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: 'Grafik Suhu'
            }
        }
    }
});

new Chart(document.getElementById('chartKelembapan'), {
    type: 'line',
    data: {
        labels: labelWaktu,
        datasets: [{
            label: 'Humidity (%)',
            data: dataKelembapan,
            borderColor: 'blue',
            backgroundColor: 'rgba(0, 0, 255, 0.1)',
            borderWidth: 2,
            tension: 0.3
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: 'Grafik Kelembapan'
            }
        }
    }
});

new Chart(document.getElementById('chartTekanan'), {
    type: 'line',
    data: {
        labels: labelWaktu,
        datasets: [{
            label: 'Pressure (hPa)',
            data: dataTekanan,
            borderColor: 'green',
            backgroundColor: 'rgba(0, 255, 0, 0.1)',
            borderWidth: 2,
            tension: 0.3
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: {
                display: true,
                text: 'Grafik Tekanan Udara'
            }
        }
    }
});