document.addEventListener('DOMContentLoaded', () => {
    // Pricing Toggle Logic
    const pricingSwitch = document.getElementById('pricing-switch');
    const monthlyLabel = document.getElementById('monthly-label');
    const yearlyLabel = document.getElementById('yearly-label');
    const amounts = document.querySelectorAll('.amount');
    const originalAmounts = Array.from(amounts).map(el => el.textContent);

    pricingSwitch.addEventListener('change', () => {
        if (pricingSwitch.checked) {
            // Yearly styling
            monthlyLabel.classList.remove('active');
            yearlyLabel.classList.add('active');
            
            // Update prices (Mock logic: x10 instead of x12 as a discount)
            amounts[0].textContent = '0'; // Starter stays 0
            amounts[1].textContent = '290'; // Pro Yearly
            document.querySelectorAll('.period').forEach(el => el.textContent = '/yr');
        } else {
            // Monthly styling
            yearlyLabel.classList.remove('active');
            monthlyLabel.classList.add('active');
            
            // Revert prices
            amounts[0].textContent = originalAmounts[0];
            amounts[1].textContent = originalAmounts[1];
            document.querySelectorAll('.period').forEach(el => el.textContent = '/mo');
        }
    });

    // Simple Mobile Menu Toggle (Optional enhancement)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    // In a real app we'd add a mobile menu overlay here
    mobileBtn.addEventListener('click', () => {
        alert('Mobile menu clicked! (Implementation would toggle a nav drawer)');
    });
});
