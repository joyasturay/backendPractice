import { User } from "../../models/user.model";
import bcrypt from "bcrypt";
import redisClient from "../../utils/redis";
import { generateToken } from "../../utils/jwt";

export class AuthService {
  static async registerUser(data: any) {
    const { name, email, password } = data;
    const exisitingUser = await User.findOne({
      email,
    });
    if (exisitingUser) {
      throw new Error("user already exists");
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    await redisClient.setex(
      `user:${newUser._id}`,
      86400,
      JSON.stringify({
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      }),
    );
    const token = generateToken(newUser._id.toString());
    return {
      user: {
        id: newUser._id,
        name,
        email,
      },
      token,
    };
  }
  static async loginUser(data: any) {
    const { email, password } = data;
    const user = await User.findOne({
      email,
    });
    if (!user) {
      throw new Error("User not found");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("password dont match");
    }
    await redisClient.setex(
      `user:${user._id},`,
      86400,
      JSON.stringify({
        id: user._id,
        name: user.name,
        email: user.email,
      }),
    );
    const token = generateToken(user._id.toString());
    return {
      user: {
        id: user._id,
        name: user.name,
        email,
      },
      token,
    };
  }
}
