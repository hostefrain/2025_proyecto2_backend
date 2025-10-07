export interface IUsuarioRepository {
  findByEmail(email: string): Promise<any>;
  findOne(options: any): Promise<any>;
  createUsuario(data: any): Promise<any>;
  findByActivationToken(token: string): Promise<any>;
  findByResetPasswordToken(token: string): Promise<any>;
  saveUsuario(user: any): Promise<any>;
}