import { Injectable, NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, "jwt") {
    constructor(configService: ConfigService) {
        const secret = configService.get<string>("JWT_SECRET")
        if (!secret) {
            throw new NotFoundException("JWT not available!!")
        }
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: secret,
        })
    }


async validate(payload: any){
    return {userId: payload.sub,
        email: payload.email,
        role: payload.role
    }
}



}