import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class RoleGuardGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,  ): boolean | Promise<boolean> | Observable<boolean> {
      const reqst = context.switchToHttp().getRequest()
      const isAdmin = reqst.headers.authorization
      console.log("gaurd",reqst.headers)
      if(isAdmin == "admin"){
        return true
      }

    return false;
  }
}
