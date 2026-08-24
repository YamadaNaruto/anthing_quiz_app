// アプリ全体で共有するデータ型

// genres テーブルの1行
export type Genre = {
  id: number;
  name: string;
};

// questions テーブルの1行
export type Question = {
  id: number;
  genre_id: number;
  question: string;
  answer: string;
  correct_count: number;
};

// 全ジャンル出題:JOIN でジャンル名を付けた結果の1行
export type QuestionWithGenre = Pick<Question, 'question' | 'answer'> & {
  genreName: string;
};
