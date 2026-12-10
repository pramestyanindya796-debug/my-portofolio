// featured = tampil di beranda, dark = kartunya berlatar gelap.
// Bidang yang dikosongkan tidak ikut ditampilkan di halaman detail.
export const projects = [
    {
        slug : 'iot-dashboard',
        title : 'IoT Dashboard',
        category : 'Website Dashboard',
        year : '2025',
        liveUrl : 'https://pramestyanindya796-debug.github.io/IoT_Dashboard/',
        repoUrl : 'https://github.com/pramestyanindya796-debug/IoT_Dashboard',
        image : '/IoT_Dashboard.webp',
        featured : true,
        dark : true,

        summary : 'A room temperature and humidity monitoring dashboard that receives sensor data in real time via MQTT.',

        description : 'An IoT-based temperature and humidity monitoring system. Sensors integrated into the circuit read the rooms conditions, and an ESP32 processes this data, transmitting it via the MQTT protocol. The received data is then displayed on a website in real-time—presented as both numerical values ​​and graphs—allowing for the monitoring of environmental changes directly from a browser, without the need to physically check the device.',

        problem : 'Manual monitoring of room temperature and humidity requires checking the sensor devices directly. This makes it difficult for users to stay informed about changes in room conditions in a prompt and continuous manner.',
        role : 'Developing a dashboard website to display temperature and humidity data from IoT sensors. Responsible for creating the dashboard interface, integrating MQTT communication, and implementing real-time data visualization.',
        decision : 'HTML, CSS, and JavaScript are used to build a lightweight and responsive dashboard interface, with Chart.js employed to render the graphs. The MQTT protocol was selected as the communication medium between the IoT devices and the website, as it supports real-time data exchange.',
        result : 'Successfully developed a web-based dashboard that displays real-time temperature and humidity data from IoT sensors in the form of numerical values ​​and graphs. Users can monitor changes in room conditions via a web browser, eliminating the need to check the devices directly.',

        tech : ['HTML', 'CSS', 'JavaScript', 'Chart.js', 'MQTT'],
    },
    {
        slug : 'desa-wisata-prambanan',
        title : 'Tourist Village Profile Website',
        category : 'Prambanan, Yogyakarta',
        year : '2025',
        liveUrl : 'https://pramestyanindya796-debug.github.io/desa-wisata/',
        repoUrl : 'https://github.com/pramestyanindya796-debug/desa-wisata',
        image : '/desa-wisata.webp',
        featured : true,
        dark : true,

        summary : 'A tourism village profile website that introduces the history, culture, and beauty of the Prambanan Temple area.',

        description : 'A tourism village profile website that showcases the history, culture, and beauty of the Prambanan Temple area. Built using React and Vite, it employs React Router to manage page navigation, ensuring that switching between menus feels instantaneous without requiring a browser reload. Each cultural card is interactive—clicking it opens a pop-up with a detailed explanation—and the entire layout is fully responsive, adapting seamlessly from mobile screens to desktops. The website is automatically deployed to GitHub Pages whenever the code is updated.',
        problem : 'Information regarding the history, culture, and tourism potential of the Prambanan area is scattered across various sources. There is a need for a digital platform that can present tourism information in a structured, engaging, and easily accessible manner for visitors.',
        role : 'Developed a profile website for a tourism village using React. Responsibilities included building the user interface, structuring page components, implementing inter-page navigation, creating pop-up features for cultural information, and ensuring a responsive design.',
        decision : 'React is used to build component-based interfaces, resulting in code that is more structured and easier to develop. Vite serves as the build tool, utilizing a default React template configuration, while React Router is implemented to manage navigation between pages without requiring a browser reload.',
        result : 'Successfully developed a tourism village profile website that presents information on the history, culture, and tourism potential of Prambanan. The website features inter-page navigation, pop-up information on cultural cards, and a responsive design accessible via both desktop and mobile devices.',
        tech : ['React', 'Vite', 'React Router', 'CSS'],
    },
]
