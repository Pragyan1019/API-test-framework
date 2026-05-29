import { BaseAPI } from "./base.api";

export interface User {
  id: string;
  name: string;
  email?: string;
  password?: string;
  createdAt: string;
  companyName?:string;
  phoneNumber?:string;
}

export class UserAPI extends BaseAPI {

  async create(
    payload: Omit<User, "id" | "createdAt">,
  ) {
    const body = await this.post<{ data: any }>(
      "/users/register",
      payload as Record<string,string>,
    );
    return body.data;
  }
  async login(payload: Omit<User,"id"|"createdAt"|"name"|"companyName"|"phoneNumber">){
    const body = await this.post<{data:any}>(
      "/users/login",
      payload as Record<string,string>
    )
    return body.data
  }

  async getById( token: string): Promise<User> {
    const body = await this.get<{ data: User }>(`/users/profile`, token);
    return body.data;
  }

  async getAll(token: string): Promise<User[]> {
    const body = await this.get<{ data: User[] }>("/users", token);
    return body.data;
  }

  async update(
    payload: Partial<User>,
    token: string
  ): Promise<User> {
    const body = await this.patch<{ data: User }>(
      `/users/profile`,
      payload, 
      token
    );
    return body.data;
  }

  async deleteMe(token: string): Promise<void> {
    return super.delete("/users/delete-account", token);
  }
}