import { Request, Response } from "express";
import { UserService } from "../services/user.Service";


export class UserController {
    private UserService : UserService

    constructor(userService : UserService) {
        this.UserService = userService;
    }
    async getById(req: Request, res: Response) {
        const userId = req.params.id;
        const user = await this.UserService.GetUserData("id", userId);
        res.json(user);
    }

  async UpDateProfile(req: Request, res: Response) {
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
  
      const account = await this.UserService.updateUser(req.body.data, id);
  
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

}


