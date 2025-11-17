import { User } from "./user.ts";

const adminUser = new User("admin", "123456", 27, "zuzka@gmail.com");
adminUser.logUser();
adminUser.setAge(54);
console.log("Username admina");
console.log("Email: " + adminUser.getEmail());
