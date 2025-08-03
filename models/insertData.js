const mongoose = require("mongoose");
const Note = require("./notesSchema");
const { faker } = require("@faker-js/faker");

main()
  .then(() => {
    console.log("data entered successfully");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/MakeNote");
}

const insertdata = async function () {
  const deletedata = Note.deleteMany({});
  for (let i = 0; i < 50; i++) {
    const data = new Note({
      heading: faker.lorem.words(3),
      title: faker.lorem.sentence(5),
      content: faker.lorem.paragraphs(2),
    });

    await data.save();
  }
  console.log("data has been saved into the database");
};

insertdata();
