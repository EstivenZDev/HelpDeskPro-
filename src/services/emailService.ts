import nodemailer from "nodemailer";

export const sendEmail = async (to: string | string[], subject: string, html: string) => {
    const userMail = process.env.EMAIL_USER;
    const passMail = process.env.EMAIL_PASS;

    if (!userMail || !passMail) {
        throw new Error("Faltan EMAIL_USER o EMAIL_PASS en variables de entorno");
    }

    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: userMail,
            pass: passMail,
        },
    });

    await transporter.verify();

    await transporter.sendMail({
        from: `"HelpDeskPro" <${userMail}>`,
        to,
        subject,
        html,
    });

    return true;
};
