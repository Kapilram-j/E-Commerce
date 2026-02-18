package com.backend.E_Commerce.Backend.SpringSecurity;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {
    private final String SECRET="0PgbALRwyh2AHUDsnxGrCGSnPBMg2wy5";

    public Key key=Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));

    public String generateToken(String email,String role){
        return Jwts.builder()
                .setSubject(email)
                .claim("role",role)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis()+86400000))
                .signWith(key)
                .compact();
    }

    public String extractUserName(String Token){
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(Token)
                .getBody()
                .getSubject();
    }

    public boolean isTokenValid(String Token){
        try {
            extractUserName(Token);
            return true;
        }
        catch (Exception e){
            return false;
        }
    }

}
