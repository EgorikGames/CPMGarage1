// Данные машин
const cars = [
    { id: 0, name: "BMW e36", emoji: "🚗", status: "available" },
    { id: 1, name: "BMW M1", emoji: "🏎️", status: "available" },
    { id: 2, name: "Volkswagen Scirocco III", emoji: "🚙", status: "available" },
    { id: 3, name: "BMW F10", emoji: "🚗", status: "available" },
    { id: 4, name: "Гелик (старый)", emoji: "🚙", status: "available" },
    { id: 5, name: "Chevrolet Camaro", emoji: "🏎️", status: "available" },
    { id: 6, name: "Subaru BRZ", emoji: "🚗", status: "available" },
    { id: 7, name: "Lexus LFA", emoji: "🏎️", status: "available" },
    { id: 8, name: "Infiniti G25", emoji: "🚙", status: "available" },
    { id: 9, name: "Subaru Impreza WRX", emoji: "🚗", status: "available" },
    { id: 10, name: "Ferrari F12", emoji: "🏎️", status: "available" },
    { id: 11, name: "GTR 34", emoji: "🚗", status: "available" },
    { id: 12, name: "Mitsubishi Lancer", emoji: "🚙", status: "available" },
    { id: 13, name: "Honda Civic", emoji: "🚗", status: "available" },
    { id: 14, name: "GTR 35", emoji: "🏎️", status: "available" },
    { id: 15, name: "Audi RS4", emoji: "🚗", status: "available" },
    { id: 17, name: "Mercedes W204", emoji: "🚙", status: "available" },
    { id: 18, name: "Silvia s15", emoji: "🏎️", status: "available" },
    { id: 19, name: "Mercedes AMG GT", emoji: "🚗", status: "available" },
    { id: 20, name: "Audi TT", emoji: "🚙", status: "available" },
    { id: 21, name: "Jeep (старый)", emoji: "🚙", status: "available" },
    { id: 22, name: "BMW M6 gran coupe", emoji: "🚗", status: "available" },
    { id: 23, name: "Hyundai Veloster I", emoji: "🏎️", status: "available" },
    { id: 24, name: "Porsche Panamera", emoji: "🚗", status: "available" },
    { id: 27, name: "Bugatti Veyron", emoji: "🏎️", status: "available" },
    { id: 28, name: "Porsche Caen", emoji: "🚗", status: "available" },
    { id: 29, name: "Honda 5D", emoji: "🚙", status: "available" },
    { id: 30, name: "BMW e39", emoji: "🚗", status: "available" },
    { id: 31, name: "BMW e60", emoji: "🏎️", status: "available" },
    { id: 32, name: "Koenigsegg Agera", emoji: "🚗", status: "available" },
    { id: 35, name: "Ford Mustang V", emoji: "🏎️", status: "available" },
    { id: 37, name: "Ford Transit", emoji: "🚙", status: "available" },
    { id: 39, name: "Dodge Charger R/T 1970", emoji: "🚗", status: "available" },
    { id: 40, name: "Corvette c7", emoji: "🏎️", status: "available" },
    { id: 41, name: "McLaren P1", emoji: "🚗", status: "available" },
    { id: 42, name: "Lamborghini Aventador", emoji: "🏎️", status: "available" },
    { id: 43, name: "Lexus GS", emoji: "🚗", status: "available" },
    { id: 44, name: "Lamborghini Veneno", emoji: "🏎️", status: "available" },
    { id: 45, name: "BMW e34", emoji: "🚗", status: "available" },
    { id: 47, name: "Honda S2000", emoji: "🏎️", status: "available" },
    { id: 48, name: "Ford Mustang Boss", emoji: "🚗", status: "available" },
    { id: 48, name: "Mazda RX-8 I 2003", emoji: "🏎️", status: "available" },
    { id: 49, name: "Toyota Supra А80(Мк4)", emoji: "🚗", status: "available" },
    { id: 51, name: "Ferrari 250 gt(старая)", emoji: "🏎️", status: "available" },
    { id: 53, name: "2000 GTR", emoji: "🚗", status: "available" },
    { id: 54, name: "BMW e28", emoji: "🚙", status: "available" },
    { id: 55, name: "Хамер H1", emoji: "🚙", status: "available" },
    { id: 56, name: "BMW e92", emoji: "🚗", status: "available" },
    { id: 57, name: "Cadillac CTS I", emoji: "🏎️", status: "available" },
    { id: 58, name: "Ferrari 458", emoji: "🚗", status: "available" },
    { id: 59, name: "Смарт", emoji: "🚙", status: "available" },
    { id: 60, name: "Cadillac Escalade", emoji: "🚙", status: "available" },
    { id: 61, name: "Mercedes W221", emoji: "🚗", status: "available" },
    { id: 62, name: "Dodge Charger SRT", emoji: "🏎️", status: "available" },
    { id: 65, name: "Lamborghini Gallardo", emoji: "🚗", status: "available" },
    { id: 66, name: "Chrysler 300C II", emoji: "🚙", status: "available" },
    { id: 70, name: "Truck Scania", emoji: "🚛", status: "available" },
    { id: 74, name: "Пежо 308", emoji: "🚗", status: "available" },
    { id: 76, name: "BMW Z4", emoji: "🏎️", status: "available" },
    { id: 77, name: "Мини купер Р56", emoji: "🚙", status: "available" },
    { id: 81, name: "Subaru Impreza WRX (Rally)", emoji: "🚗", status: "available" },
    { id: 82, name: "Mitsubishi Lancer Evolution IX", emoji: "🏎️", status: "available" },
    { id: 85, name: "Ford F-150 XII", emoji: "🚙", status: "available" },
    { id: 86, name: "BMW X5 E53", emoji: "🚗", status: "available" },
    { id: 87, name: "Mercedes Benz cl 65", emoji: "🏎️", status: "available" },
    { id: 88, name: "BMW M3 e46", emoji: "🚗", status: "available" },
    { id: 89, name: "Volga", emoji: "🚙", status: "available" },
    { id: 99, name: "Приора", emoji: "🚗", status: "available" },
    { id: 100, name: "Tofas", emoji: "🚙", status: "available" },
    { id: 101, name: "Ford эвакуатор", emoji: "🚛", status: "available" },
    { id: 102, name: "Четверка", emoji: "🚗", status: "available" },
    { id: 103, name: "BMW M4(старая)", emoji: "🏎️", status: "available" },
    { id: 104, name: "BMW F90", emoji: "🚗", status: "available" },
    { id: 105, name: "Dodge Challenger III", emoji: "🏎️", status: "available" },
    { id: 106, name: "Мерс W124", emoji: "🚗", status: "available" },
    { id: 107, name: "Audi RS8", emoji: "🏎️", status: "available" },
    { id: 108, name: "Audi Sport quattro", emoji: "🚗", status: "available" },
    { id: 109, name: "Porsche 911", emoji: "🏎️", status: "available" },
    { id: 110, name: "Range Rover", emoji: "🚙", status: "available" },
    { id: 111, name: "Honda Acura NSX", emoji: "🚗", status: "available" },
    { id: 112, name: "W140 (Кабан)", emoji: "🚙", status: "available" },
    { id: 113, name: "Volkswagen Golf VI", emoji: "🚗", status: "available" },
    { id: 114, name: "Mercedes e63", emoji: "🏎️", status: "available" },
    { id: 115, name: "Audi RS8 V10", emoji: "🚗", status: "available" },
    { id: 116, name: "Ford Mustang GT", emoji: "🏎️", status: "available" },
    { id: 117, name: "Audi S5", emoji: "🚗", status: "available" },
    { id: 118, name: "BMW X6", emoji: "🚙", status: "available" },
    { id: 119, name: "Хамер Разраба", emoji: "🚙", status: "available" },
    { id: 120, name: "Camry", emoji: "🚗", status: "available" },
    { id: 121, name: "Грузак 200", emoji: "🚛", status: "available" },
    { id: 123, name: "Mercedes GLE", emoji: "🚙", status: "available" },
    { id: 124, name: "Rolls-Royce Dawn", emoji: "🚗", status: "available" },
    { id: 125, name: "Lamborghini Urus", emoji: "🏎️", status: "available" },
    { id: 126, name: "GMC Пикап", emoji: "🚙", status: "available" },
    { id: 127, name: "BMW M2", emoji: "🚗", status: "available" },
    { id: 129, name: "Mazda RX-7", emoji: "🏎️", status: "available" },
    { id: 130, name: "Ford GT", emoji: "🚗", status: "available" },
    { id: 131, name: "180cx", emoji: "🏎️", status: "available" },
    { id: 132, name: "Жига", emoji: "🚗", status: "available" },
    { id: 133, name: "Мини купер", emoji: "🚙", status: "available" },
    { id: 134, name: "Mark II", emoji: "🚗", status: "available" },
    { id: 135, name: "Audi A7 4K", emoji: "🏎️", status: "available" },
    { id: 136, name: "Maybach W222", emoji: "🚗", status: "available" },
    { id: 137, name: "Honda Civic 4D", emoji: "🚙", status: "available" },
    { id: 138, name: "BMW I8", emoji: "🏎️", status: "available" },
    { id: 139, name: "Ford Crown Victoria", emoji: "🚗", status: "available" },
    { id: 140, name: "Toyota AE", emoji: "🏎️", status: "available" },
    { id: 141, name: "Dodge Viper", emoji: "🚗", status: "available" },
    { id: 142, name: "Акула", emoji: "🏎️", status: "available" },
    { id: 143, name: "Гелик новый", emoji: "🚙", status: "available" },
    { id: 144, name: "BMW M8", emoji: "🚗", status: "available" },
    { id: 145, name: "Nissan 350z", emoji: "🏎️", status: "available" },
    { id: 146, name: "Нива", emoji: "🚙", status: "available" },
    { id: 147, name: "Honda Civic Type R", emoji: "🚗", status: "available" },
    { id: 149, name: "Chevrolet Bel Air Sport Coupé 1957", emoji: "🏎️", status: "available" },
    { id: 150, name: "Supra A90(Mk5)", emoji: "🚗", status: "available" },
    { id: 151, name: "Toyota Alphard", emoji: "🚙", status: "available" },
    { id: 152, name: "Tofas (вагон)", emoji: "🚗", status: "available" },
    { id: 153, name: "BMW M4(новая)", emoji: "🏎️", status: "available" },
    { id: 154, name: "Toyota Hilux Car Пикап", emoji: "🚙", status: "available" },
    { id: 155, name: "F1", emoji: "🏎️", status: "available" },
    { id: 156, name: "GT-R 32", emoji: "🚗", status: "available" },
    { id: 157, name: "Volkswagen Golf II", emoji: "🏎️", status: "available" },
    { id: 158, name: "Mazda MX-5(кабрик)", emoji: "🚗", status: "available" },
    { id: 159, name: "Lamborghini Aventador SVJ", emoji: "🏎️", status: "available" },
    { id: 160, name: "Dodge Challenger RT Hardtop", emoji: "🚗", status: "available" },
    { id: 161, name: "Jeep Grand Cherokee", emoji: "🚙", status: "available" },
    { id: 162, name: "McLaren 720s", emoji: "🏎️", status: "available" },
    { id: 163, name: "Мерс 230 SL", emoji: "🚗", status: "available" },
    { id: 164, name: "Багги", emoji: "🏎️", status: "available" },
    { id: 165, name: "F2", emoji: "🚗", status: "available" },
    { id: 166, name: "Corvette c8", emoji: "🏎️", status: "available" },
    { id: 167, name: "RAM", emoji: "🚙", status: "available" },
    { id: 169, name: "Bentley", emoji: "🚗", status: "available" },
    { id: 170, name: "Kenworth T680(USA фура)", emoji: "🚛", status: "available" },
    { id: 171, name: "CNHTC SIONTRUK C7H", emoji: "🚛", status: "available" },
    { id: 172, name: "Rolls-Royce Cullinan", emoji: "🚗", status: "available" },
    { id: 173, name: "Mercedes CLS AMG 6.3s", emoji: "🏎️", status: "available" },
    { id: 175, name: "Mercedes W210", emoji: "🚗", status: "available" },
    { id: 176, name: "CHEVROLET C10 SILVERADO 1983", emoji: "🚙", status: "available" },
    { id: 177, name: "Silvia s13", emoji: "🏎️", status: "available" },
    { id: 178, name: "Bugatti Chiron", emoji: "🚗", status: "available" },
    { id: 179, name: "Chevrolet Caprice", emoji: "🏎️", status: "available" },
    { id: 180, name: "Ford F-100 Pickup", emoji: "🚙", status: "available" },
    { id: 181, name: "Ford Mustang I 1964", emoji: "🚗", status: "available" },
    { id: 182, name: "Ford F-350 Пикап Кена Блока", emoji: "🏎️", status: "available" },
    { id: 183, name: "Ford Mustang Кена Блока", emoji: "🚗", status: "available" },
    { id: 184, name: "Eclipse", emoji: "🏎️", status: "available" },
    { id: 185, name: "Chevrolet Impala 1967", emoji: "🚗", status: "available" },
    { id: 186, name: "Фургон", emoji: "🚙", status: "available" },
    { id: 188, name: "Porsche 911 GT3 Rs", emoji: "🏎️", status: "available" },
    { id: 189, name: "Ford Raptor Пикап", emoji: "🚙", status: "available" },
    { id: 190, name: "Peugeot 406(из фильма такси)", emoji: "🚗", status: "available" },
    { id: 191, name: "ЛиАЗ 5292(автобус)", emoji: "🚌", status: "available" },
    { id: 192, name: "RAM", emoji: "🚙", status: "available" },
    { id: 193, name: "BMW M3(вагон)", emoji: "🚗", status: "available" },
    { id: 194, name: "Mercedes SLR McLaren", emoji: "🏎️", status: "available" },
    { id: 195, name: "Туристический автобус", emoji: "🚌", status: "available" },
    { id: 196, name: "Ford Falcon", emoji: "🚗", status: "available" },
    { id: 197, name: "Volkswagen Type 2", emoji: "🚙", status: "available" },
    { id: 198, name: "Koenigsegg Jesko", emoji: "🏎️", status: "available" },
    { id: 199, name: "Corvette c6", emoji: "🚗", status: "available" },
    { id: 200, name: "Dodge Durango", emoji: "🚙", status: "available" },
    { id: 201, name: "Mercedes CLK-GTR", emoji: "🏎️", status: "available" },
    { id: 202, name: "Pagani Zonda", emoji: "🚗", status: "available" },
    { id: 204, name: "Mercedes Transit", emoji: "🚙", status: "available" },
    { id: 205, name: "Porsche 911 Classic", emoji: "🏎️", status: "available" },
    { id: 206, name: "Alpha Romeo", emoji: "🚗", status: "available" },
    { id: 207, name: "Porsche 919 Hybrid", emoji: "🏎️", status: "available" },
    { id: 208, name: "Ford Bronco", emoji: "🚙", status: "available" },
    { id: 209, name: "Lexus IS F", emoji: "🚗", status: "available" },
    { id: 210, name: "Corvette c3", emoji: "🏎️", status: "available" },
    { id: 211, name: "Audi RS7", emoji: "🚗", status: "available" },
    { id: 212, name: "Гелик 6×6", emoji: "🚙", status: "available" },
    { id: 213, name: "GT-R 33", emoji: "🏎️", status: "available" },
    { id: 214, name: "Чайник", emoji: "🚗", status: "available" },
    { id: 215, name: "Chevrolet Tahoe", emoji: "🚙", status: "available" },
    { id: 216, name: "McLaren Senna", emoji: "🏎️", status: "available" },
    { id: 217, name: "BMW X7", emoji: "🚗", status: "available" },
    { id: 218, name: "Toyota Crown", emoji: "🚙", status: "available" },
    { id: 219, name: "Volkswagen Passat", emoji: "🚗", status: "available" },
    { id: 220, name: "Nissan Fairlady Z (S30Z)", emoji: "🏎️", status: "available" },
    { id: 221, name: "Nissan NSX", emoji: "🚗", status: "available" }
];

// Функция для создания карточек машин
function renderCars() {
    const container = document.getElementById('cars-container');
    
    cars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-image">${car.emoji}</div>
            <div class="car-info">
                <h3 class="car-name">${car.name}</h3>
                <div class="car-id">ID: CAR_${car.id}</div>
                <div class="car-status status-${car.status}">
                    ${car.status === 'available' ? 'Доступна' : 'Занята'}
                </div>
            </div>
        `;
        container.appendChild(carCard);
    });
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Рендерим машины
    renderCars();
});