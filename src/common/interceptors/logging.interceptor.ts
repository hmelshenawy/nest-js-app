import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {

    const request = context.switchToHttp().getRequest()
    const method = request.method
    const url = request.url

    const strtTime = Date.now()

    return next.handle().pipe(tap(()=>{

      const duration = Date.now() - strtTime;

      console.log(`${method} ${url} - ${duration}ms`);
    }))
  }
}
