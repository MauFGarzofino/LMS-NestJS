import { PassportStrategy } from "@nestjs/passport";
import { Profile, Strategy, VerifyCallback } from "passport-google-oauth20";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(private configService: ConfigService) {
        super({
            clientID: (() => {
                const clientId = configService.get<string>('GOOGLE_CLIENT_ID');
                if (!clientId) {
                    throw new Error('GOOGLE_CLIENT_ID is not defined in the configuration.');
                }
                return clientId;
            })(),
            clientSecret: (() => {
                const clientSecret = configService.get<string>('GOOGLE_CLIENT_SECRET');
                if (!clientSecret) {
                    throw new Error('GOOGLE_CLIENT_SECRET is not defined in the configuration.');
                }
                return clientSecret;
            })(),
            callbackURL: 'http://localhost:3000/api/auth/google-redirect',
            scope: ['email', 'profile'],
        });
    }

    async validate(
        accessToken: string,
        refreshToken: string,
        profile: Profile,
    ): Promise<any> {
        console.log('profile:', profile);

        const { name, emails, photos } = profile;

        return {
            email: emails?.[0]?.value,
            firstName: name?.givenName,
            lastName: name?.familyName,
            picture: photos?.[0]?.value,
            accessToken,
            refreshToken,
        };
    }
}
