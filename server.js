require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const userRouter = require("./route/user_router");
const nodemailer=require("nodemailer");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: "gowthaminellipudi19@gmail.com",
        pass: "vhckvhduveqsnxmk"
    }
});

function sendMail(to, sub, msg) {
    return transporter.sendMail({
        from: "gowthaminellipudi19@gmail.com",
        to: to,
        subject: sub,
        html: msg
    });
}

app.post("/send-mail", async (request, response) => {
    const { to, subject, message } = request.body;

    try {
        const info = await sendMail(to, subject, message);
        response.json({ success: true, message: "Email sent", info });
    } catch (err) {
        response.status(500).json({ success: false, error: err });
    }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB Error:", err));

app.use("/api/users", userRouter);

app.listen(port, () => console.log(`Server running on port ${port}`));

