import { Controller, Post, Body } from '@nestjs/common';

class CalculateDto {
  task: string;
  water: number;
}

@Controller('api/calculator')
export class CalculatorController {

  @Post('recipe')
  calculateRecipe(@Body() data: CalculateDto) {
    console.log('✅ Получен запрос на расчет:', data);

    const waterVol = data.water || 0;
    let ashAmount = 0;
    let timeStr = '';

    if (data.task === 'dishes') {
      ashAmount = waterVol * 50; 
      timeStr = '1 час';
    } else if (data.task === 'laundry') {
      ashAmount = waterVol * 100;
      timeStr = '2-3 часа (приготовление щелока)';
    } else if (data.task === 'floors') {
      ashAmount = waterVol * 30;
      timeStr = '30 минут';
    }

    return {
      ash: ashAmount,
      time: timeStr,
      steps: '1. Просейте древесную золу от крупных углей.\n2. Залейте золу горячей водой в нужной пропорции.\n3. Тщательно перемешайте и дайте настояться указанное время.\n4. Аккуратно слейте прозрачную жидкость (щелок) — она и является моющим средством.',
    };
  }
}