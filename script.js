   function showPage(pageId) {
            document.querySelectorAll('.login-container').forEach(card => card.classList.add('hidden'));
            document.getElementById(pageId).classList.remove('hidden');
        }

        document.getElementById('signupForm').onsubmit = function(e) {
            const p1 = document.getElementById('s_pass').value;
            const p2 = document.getElementById('s_confirm').value;
            const error = document.getElementById('passError');

            if (p1 !== p2) {
                e.preventDefault();
                error.style.display = 'block';
            } else {
                error.style.display = 'none';
            }
        };