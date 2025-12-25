// Create snowflakes
const snowContainer = document.querySelector('.snow-container');
const snowflakeCount = 100;

for (let i = 0; i < snowflakeCount; i++) {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.textContent = '❄';
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.animationDelay = Math.random() * 10 + 's';
    snowContainer.appendChild(snowflake);
}
