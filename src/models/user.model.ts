import { IUser } from "../interfaces/user.interface";

let users: IUser[] = [
  { id: 1, name: "Alice", email: "alice@example.com", password: "1234" }
];

export class UserModel {
  static async findAll(): Promise<IUser[]> {
    return users;
  }

  static async findById(id: number): Promise<IUser | undefined> {
    return users.find(u => u.id === id);
  }

  static async findByEmail(email: string): Promise<IUser | undefined> {
    return users.find(u => u.email === email);
  }

  static async create(data: Omit<IUser, "id">): Promise<IUser> {
    const newUser: IUser = { id: users.length + 1, ...data };
    users.push(newUser);
    return newUser;
  }
}
