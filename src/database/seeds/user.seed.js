// import bcrypt from "bcrypt";
// import models from "../../models/index.js";

// const seedUserData = async () => {
//   const hashedPassword = await bcrypt.hash("admin1234", 10);
//   const userData = [
//     {
//       firstName: "Admin",
//       lastName: "Admin",
//       email: "admin@gmail.com",
//       password: hashedPassword,
//       roles: [{ name: "admin" }],
//       isActive: 1,
//     },
//   ];

//   for (const user of userData) {
//     try {
//       const existingUser = await models.User.findOne({ email: user.email });
//       if (!existingUser) {
//         await models.User.create(user);
//         console.log(`User '${user.email}' created.`);
//       } else {
//         console.log(`User '${user.email}' already exists.`);
//       }
//     } catch (error) {
//       console.error(`Error seeding user '${user.email}':`, error);
//     }
//   }
// };

// export default seedUserData;
