import { Request, Response } from "express";
import { Account, update } from "../Repository/accountModel";
import dotenv from "dotenv";
dotenv.config();

// const appUrl = process.env.APP_URL;
// const minioEndpoint = process.env.MINIO_ENDPOINT;
// const minioPort = process.env.MINIO_PORT;

export const getAccount = async (req: Request, res: Response) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const id: number = (req as any).user.id;
  const account = await Account.byId(id);

  res.status(200).json(account);
};

export const updateAccount = async (req: Request, res: Response) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const id = (req as any).user?.id;
      if (!id) {
        res.status(400).json({ error: "❌ يجب إرسال ID المستخدم" });
        return;
      }
  
      if (req.file) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const fileLocation = (req.file as any).location;
        req.body.data = { ...req.body.data, profile_picture: fileLocation };
      }
  
      const account = await update(req.body.data, id).catch((err) => {
        console.log("❌ Error in update:", err.message);
        throw err;
      });
  
      console.log(account, "account");
  
      res.status(200).json({
        success: true,
        message: "data updated successfully",
      });
      return; // 🛑 هذا ضروري!
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  };
  
