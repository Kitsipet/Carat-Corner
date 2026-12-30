window.onload = function() {
    const allContent = document.querySelectorAll('.con');
    allContent.forEach(content => {
        content.style.display = 'none';
    });
    }

    function showContent(memberId) {
        const allContent = document.querySelectorAll('.con');
        allContent.forEach(content => {
            content.style.display = 'none';
        });

        const selectedContent = document.getElementById(memberId);
        selectedContent.style.display = 'flex';
    }

    const pics = document.querySelectorAll('.pic');
    let selectedPic = null;

    pics.forEach(pic => {
        pic.onclick = function() {
            const selectedContent = document.getElementById(this.getAttribute('data-id'));
            selectedContent.style.display = 'flex';

            if (selectedPic) {
                selectedPic.style.width = '70px';
            }

            this.style.width = '225px';
            selectedPic = this;
        };

        pic.onmouseout = function() {
            if (!this.classList.contains('selected')) {
                this.style.width = '70px';
            }
        };
    });

    function handleMouseOver(event) {
        event.target.style.width = '225px';
    }

    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('pic')) {
            if (selectedPic && event.target!== selectedPic) {
                selectedPic.style.width = '70px';
            }
            selectedPic = event.target;
            selectedPic.style.width = '225px';
        }
    });