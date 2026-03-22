import { IBaseRepository } from "@/shared/repositories";
import { User } from "../user.entity";

export interface IUserRepository extends IBaseRepository<User> {
      findByEmail(email: string): Promise<User | null>;
}
