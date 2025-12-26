document.querySelector('.btn-primary').addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
});

const skillSection = document.querySelector('#skills');
const progressBars = document.querySelectorAll('.progress-bar');

function showSkills() {
    progressBars.forEach(bar => {
        const value = bar.getAttribute('data-skill');
        bar.style.width = value;
    });
}

window.addEventListener('scroll', () => {
    const sectionPos = skillSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos) {
        showSkills();
    }
});

