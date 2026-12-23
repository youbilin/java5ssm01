package com.ssm.demo.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Web 相关配置：
 * 1. 全局跨域，替代控制器上的 @CrossOrigin；
 * 2. 让 JSON 响应头带上 charset=UTF-8，避免部分旧客户端（如 PowerShell 5.1）按 ISO-8859-1 解码导致中文乱码。
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOriginPatterns("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600);
    }

    @Override
    public void extendMessageConverters(List<HttpMessageConverter<?>> converters) {
        for (HttpMessageConverter<?> converter : converters) {
            if (converter instanceof MappingJackson2HttpMessageConverter) {
                MappingJackson2HttpMessageConverter jacksonConverter = (MappingJackson2HttpMessageConverter) converter;
                List<MediaType> mediaTypes = jacksonConverter.getSupportedMediaTypes().stream()
                        .map(type -> new MediaType(type, StandardCharsets.UTF_8))
                        .collect(Collectors.toList());
                jacksonConverter.setSupportedMediaTypes(mediaTypes);
            }
        }
    }
}