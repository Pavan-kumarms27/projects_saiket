const form = document.getElementById('contactForm');

        form.addEventListener('submit', function(e){
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if(name === '' || email === '' || message === ''){
                alert('Please fill all fields!');
                return;
            }

            if(!email.includes('@')){
                alert('Please enter a valid email!');
                return;
            }

            alert('Thank you for contacting me, ' + name + '!');
            form.reset();
        });