import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { Observable } from "rxjs";

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
    canActivate(context) : boolean | Promise<boolean> | Observable<boolean> {
        console.log('jwt guard')
        return super.canActivate(context);
    }
}