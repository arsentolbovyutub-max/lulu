const doc = document, modal = doc.getElementById('chartModal');
const toggle = (v) => modal.classList.toggle('active', v);

doc.getElementById('openModal').onclick = () => {
    toggle(true);
    new Chart(doc.getElementById('myBarChart'), {
        type: 'bar',
        data: {
            labels: ['A', 'B', 'C', 'D', 'E'],
            datasets: [{
                label: 'Natija',
                data: [46, 64, 76, 67, 49],
                backgroundColor: ['#006eff', '#ff7b00', '#00ff00', '#ff0800', '#b700ff']
            }]
        }
    });
};


doc.querySelector('.close_btn').onclick = () => toggle(false);
doc.querySelector('.modal_active').onclick = () => toggle(false);
window.onclick = (e) => e.target == modal && toggle(false);

