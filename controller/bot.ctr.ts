import type { NextFunction, Request, Response } from "express"
import TelegramBot from "node-telegram-bot-api"
import { Bot } from "../model/bot.model.js";
import { BotUser } from "../model/botUser.model.js";
import { Op } from "sequelize";

Bot.sync({ force: false })
BotUser.sync({ force: false })

const bot = new TelegramBot(process.env.BOT_TOKEN as string, { polling: true });

bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id as number
    const full_name = msg.from?.first_name as string
    const foundUser = await BotUser.findOne({ where: { chat_id: chatId } })
    if (msg.text === "/start") {
        if (!foundUser?.dataValues) {
            await BotUser.create({ full_name, chat_id: chatId })
            bot.sendMessage(chatId, " telefon raqamingizni kiriting", {
                reply_markup: {
                    keyboard: [[{ text: "Telefon raqamni kiritish", request_contact: true }]],
                    resize_keyboard: true,
                    one_time_keyboard: true
                }
            })
        } else {
            if (foundUser.dataValues && !foundUser.dataValues.phone_number) {
                bot.sendMessage(chatId, "telefon raqamingizni kiriting", {
                    reply_markup: {
                        keyboard: [[{ text: "Telefon raqamni kiritish", request_contact: true }]],
                        resize_keyboard: true,
                        one_time_keyboard: true
                    }
                })
            }
            bot.sendMessage(chatId, "Siz  ro'yxatdan o'tgansiz")
        }
    } else {

    }
})

bot.on("message", async (msg) => {
    const chatId = msg.chat.id as number

    const foundedUser = await BotUser.findOne({ where: { chat_id: chatId } })

    if (msg.contact) {
        if (foundedUser) {
            await BotUser.update({ phone_number: msg.contact?.phone_number }, { where: { chat_id: foundedUser.dataValues.chat_id } })
        }
    }
    if (msg.text && msg.text !== "/start") {
        await Bot.create({ full_name: foundedUser?.dataValues.full_name, phone_number: foundedUser?.dataValues.phone_number, message: msg.text, chat_id: foundedUser?.dataValues.chatId })
        bot.sendMessage(chatId, "Xabaringiz qabul qilindi")
    }
})

export const getMessageFromToday = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);
        const messages = await Bot.findAll({
            where: {
                createdAt: { [Op.gte]: currentDate }
            }
        });
        res.status(200).send(messages)
    } catch (error: any) {
        res.status(500).send({ message: error.message })
    }
}