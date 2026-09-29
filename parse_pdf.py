import fitz
import json
import re
import sys

def parse_pdf(pdf_path, json_path):
    doc = fitz.open(pdf_path)
    text = ""
    for page in doc:
        text += page.get_text() + "\n"
        
    questions_raw = re.split(r'(?:QUESTION NO:|NO\.)\s*\d+', text)
    
    results = []
    for q_raw in questions_raw[1:]:
        lines = q_raw.split('\n')
        cleaned_lines = []
        for line in lines:
            line_str = line.strip()
            if not line_str:
                continue
            if "IT Certification Guaranteed, The Easy Way!" in line_str:
                continue
            if re.match(r'^\d+$', line_str):
                continue
            cleaned_lines.append(line_str)
            
        cleaned_text = '\n'.join(cleaned_lines)
        
        answer_match = re.search(r'\nAnswer:\s*([A-F ]+)', '\n' + cleaned_text)
        explanation_match = re.search(r'\nExplanation:(.*)', '\n' + cleaned_text, re.DOTALL)
        
        answer = answer_match.group(1).replace(" ", "") if answer_match else ""
        explanation = explanation_match.group(1).strip() if explanation_match else ""
        
        if answer_match:
            match_start_in_cleaned = answer_match.start() - 1 
            q_and_opt_text = cleaned_text[:max(0, match_start_in_cleaned)].strip()
        else:
            q_and_opt_text = cleaned_text.strip()
            
        opts_starts = [(m.start(), m.group(1)) for m in re.finditer(r'(?:^|\n)([A-F])\.\s', q_and_opt_text)]
        
        if not opts_starts:
            print(f"Could not find options for a question.")
            continue
            
        question_text = q_and_opt_text[:opts_starts[0][0]].strip()
        
        options = []
        for i in range(len(opts_starts)):
            start_idx = opts_starts[i][0]
            if q_and_opt_text[start_idx] == '\n':
                start_idx += 1 # skip the newline
            
            if i + 1 < len(opts_starts):
                end_idx = opts_starts[i+1][0]
                opt_text = q_and_opt_text[start_idx:end_idx].strip()
            else:
                opt_text = q_and_opt_text[start_idx:].strip()
                
            opt_text = opt_text.replace('\n', ' ')
            options.append(opt_text)
            
        question_text = question_text.replace('\n', ' ')
        explanation = explanation.replace('\n', ' ')
        
        results.append({
            "question": question_text,
            "options": options,
            "answer": answer,
            "explanation": explanation
        })
        
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=4)
    print(f"Extracted {len(results)} questions to {json_path}")

if __name__ == "__main__":
    parse_pdf(sys.argv[1], sys.argv[2])
