// Objects Example //

//let userFirstName = `Justin`
//let userLastName = `Tipton`
//let userDiscordId = `griptatanongrata`
//let userSubscriptionStatus = `Basic`

//let user = {
//  username: "Justin",
//  email: "j.ttipton@yahoo.com",
//  subscriptionStatus: "Basic",
//  discordId: "griptatanongrata",
//};

//console.log(user.username); // David
//console.log(user.subscriptionStatus); // VIP

//let users = [
//  {
//    username: "Justin",
//    email: "j.ttipton@yahoo.com",
//    password: "test123",
//    subscriptionStatus: "Basic",
//    discordId: "griptatanongrata",
//    lessonsCompleted: [0, 1],
//  },
//  {
//    username: "Matri",
//    email: "matri@frontify.com",
//    password: "matri123",
//    subscriptionStatus: "VIP",
//    discordId: "Matri0001",
//    lessonsCompleted: [0, 1, 2, 3],
//  },
//];

//console.log(users[0].username); // Justin
//users[0].lessonsCompleted.map((element) => //element * 2); // [0, 2]

function login(email, password) {
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      if (users[i].password === password) {
        console.log("Log the user in, the details are correct");
      } else {
        console.log("Password is incorrect, try again");
      }
      return;
    }
  }
  console.log("could not find an email that matches");
}
