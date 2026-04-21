document.getElementById("open-btn").addEventListener("click", function() {
    var box = document.getElementById("box");
    if (box.style.display === "none"){
        box.style.display = "block";
    } else {
        box.style.display = "none";
    }
});


const fixStay = document.querySelector(".stay");
const scrollContent = document.querySelector(".scroll");

scrollContent.style.top = fixStay.offsetHeight + "px";
scrollContent.style.height = `calc(100% - ${fixStay.offsetHeight}px)`;

function openNav() {
    document.getElementById("mySidenav").style.width = "60vh";
  }
  
  function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
  }






function calculatePerformance() {
            const gpaInput = document.getElementById('gpaInput');
            const gpaValue = parseFloat(gpaInput.value);
            const errorDiv = document.getElementById('error');
            const messageBox = document.getElementById('messageBox');
            const marker = document.getElementById('marker');
            const tiers = document.querySelectorAll('.gpa-tier');

            // Clear previous error
            errorDiv.textContent = '';

            // Validate input
            if (isNaN(gpaValue) || gpaValue < 0 || gpaValue > 5) {
                errorDiv.textContent = '❌ Please enter a valid GPA between 0.00 and 5.00';
                messageBox.classList.remove('show');
                return;
            }

            // Determine tier and message
            let tierIndex, message, messageClass, markerClass, emoji;

            if (gpaValue >= 4.0) {
                tierIndex = 0;
                message = '🎉 Outstanding Achievement! You\'re excelling academically. Keep up this excellent work!';
                messageClass = 'message-success';
                markerClass = 'marker-success';
                emoji = '✨';
            } else if (gpaValue >= 2.5) {
                tierIndex = 1;
                message = '👊 Good Progress! You\'re on the right track. Keep it up and aim even higher!';
                messageClass = 'message-average';
                markerClass = 'marker-average';
                emoji = '💪';
            } else {
                tierIndex = 2;
                message = 'Warning: Based on your current performance, this message is to signify you on the urgency of your performance, follow the instructions and meet your level advisor for assistance, PAAU is interested and confident in seing you rise/suceed.';
                messageClass = 'message-warning';
                markerClass = 'marker-warning';
                emoji = '📚';
            }

            // Update marker position and styling
            marker.className = `student-marker ${markerClass}`;
            marker.textContent = emoji;
            marker.style.left = '';

            // Scroll to correct tier
            tiers.forEach((tier, index) => {
                if (index === tierIndex) {
                    tier.style.transform = 'scale(1.05)';
                    tier.style.boxShadow = index === 0 
                //         ? '0 6px 25px rgba(16, 185, 129, 0.4)'
                //         : index === 1
                //         ? '0 6px 25px rgba(245, 158, 11, 0.4)'
                //         : '0 6px 25px rgba(239, 68, 68, 0.4)';
                // } else {
                    // tier.style.transform = 'scale(1)';
                    // tier.style.boxShadow = index === 0
                    //     ? '0 4px 15px rgba(16, 185, 129, 0.3)'
                    //     : index === 1
                    //     ? '0 4px 15px rgba(245, 158, 11, 0.3)'
                    //     : '0 4px 15px rgba(239, 68, 68, 0.3)';
                }
            });

            // Update message box
            messageBox.className = `message-box ${messageClass} show`;
            messageBox.textContent = message;

            // Update stats
            document.getElementById('currentGpa').textContent = gpaValue.toFixed(2);
            document.getElementById('statusDisplay').textContent = 
                gpaValue >= 4.0 ? '🎓 Excellent' : gpaValue >= 2.5 ? '⭐ Good' : '⚠️ Needs Help';
            
            // Calculate progress to 5.0
            const progressPercent = Math.round((gpaValue / 5.0) * 100);
            document.getElementById('progressDisplay').textContent = progressPercent + '%';
        }

        // Allow Enter key to trigger calculation
        document.getElementById('gpaInput').addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                calculatePerformance();
            }
        });
