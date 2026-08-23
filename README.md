# CS-465
Full Stack Dev class

## Architecture

During this course, I got experience working with a few different types of frontend development. For the customer side of the Travlr Getaways website, I used Express, HTML, and JavaScript to display the trip information. For the admin side, I used Angular to create a single-page application (SPA). The SPA was a little different because it was more interactive and allowed the admin to add and edit trips without having to reload the whole page every time.

For the backend, I used MongoDB, which is a NoSQL database. MongoDB worked well for this project because the trip information could be stored as documents instead of using traditional tables and rows. It also worked well with JavaScript and Node.js, which made it easier to send information between the database, backend, and frontend.

## Functionality

JSON and JavaScript are different even though they look pretty similar. JavaScript is the programming language used to make the application work, while JSON is mostly used to store and send data. In this project, JSON helped connect the frontend and backend. The API could send the trip data as JSON, and then the frontend could use that data to display the trips.

There were also a few times throughout the project where I had to go back and change or refactor my code as I added more features. One example was creating reusable Angular components instead of writing the same code over and over again. I also created the TripData service to keep the API requests together. This made the project more organized and made it easier to make changes without having to change code in a bunch of different places.

## Testing

Testing was a big part of this project because there were a lot of different pieces that had to work together. I learned more about how GET, POST, and PUT requests work with API endpoints. GET was used to retrieve trip information, POST was used to add new trips, and PUT was used to update existing trips.

Testing became a little more difficult once I added security. I had to make sure the admin could log in, receive a JWT token, and use that token to access the protected parts of the application. I tested the login and admin features to make sure I could still add and edit trips after logging in. This helped me understand how the frontend, backend, API, database, and security all connect together.

## Reflection

Overall, this course helped me understand full stack development a lot better. Before this course, I understood some of the different parts of web development, but I did not have as much experience putting everything together into one complete application. Building Travlr Getaways showed me how the frontend, backend, database, and API all have to work together.

I also got more experience using JavaScript, Node.js, Express, MongoDB, Angular, APIs, and authentication. One of the biggest things I improved on was troubleshooting problems when something was not working. There were definitely times during this project where something would not work the first time, and I had to go through my code and figure out what was causing it. I think that experience will help me going forward because debugging and problem solving are a big part of software development. I also now have a complete full stack project that I can add to my portfolio and show what I have learned throughout the course.
